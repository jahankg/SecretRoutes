import config from "../config";
import { AreaStore, getArea, toAreaCoords, toWorldCoords } from "../Utils/area";
import { Keys, getLookPoint, lookAt, pressKey, releaseAll, schedule, setKey } from "../Utils/input";
import { PREFIX } from "../Utils/prefix";
import { isAllowedServer } from "../Utils/server";
import { drawBox, drawLabel, drawLine, toRGB } from "../../SecretRoutes/Utils/render";

/**
 * Each ring sits on a block and does one action when you walk into it.
 * Rings that aim store the block they aim at, both relative to the area.
 * @typedef {{type: String, position: [Number, Number, Number], target: [Number, Number, Number]|null}} Ring
 */
const ACTIONS = {
  etherwarp: { aims: true, run: etherwarp, help: "sneak and use your item on the target" },
  use: { aims: true, run: (target) => { lookAt(...target); pressKey(Keys.use); }, help: "use your item at the target" },
  look: { aims: true, run: (target) => lookAt(...target), help: "look at the target" },
  walk: { aims: true, run: (target) => { lookAt(...target); setKey(Keys.forward, true); }, help: "face the target and walk" },
  stop: { aims: false, run: () => setKey(Keys.forward, false), help: "stop walking" },
  jump: { aims: false, run: () => { setKey(Keys.jump, true); schedule(2, () => setKey(Keys.jump, false)); }, help: "jump once" }
};

const rings = new AreaStore("routes.json");

// Rings the player is standing in, so each one only fires once per visit
let inside = new Set();

function etherwarp(target) {
  lookAt(...target);
  setKey(Keys.sneak, true);
  schedule(1, () => {
    lookAt(...target);
    pressKey(Keys.use);
  });
  schedule(3, () => setKey(Keys.sneak, false));
}

const playerBlock = () => [Math.floor(Player.getX()), Math.floor(Player.getY()), Math.floor(Player.getZ())];

/**
 * @returns {Array<{ring: Ring, position: Array<Number>, target: Array<Number>|null, index: Number}>} rings in world coordinates
 */
function getWorldRings(area) {
  return rings.get(area).map((ring, index) => ({
    ring,
    index,
    position: toWorldCoords(area, ring.position),
    target: ring.target ? toWorldCoords(area, ring.target) : null
  })).filter((r) => r.position && (!r.ring.target || r.target));
}

register("tick", () => {
  if (!config.autoRoutes || !isAllowedServer() || Client.isInGui()) return;
  let area = getArea();
  if (!area) {
    inside.clear();
    return;
  }

  let [px, py, pz] = playerBlock();
  let now = new Set();
  getWorldRings(area).forEach(({ ring, position: [x, y, z], target, index }) => {
    if (px !== x || pz !== z || Math.abs(py - y) > 1) return;
    let key = area.key + index;
    now.add(key);
    if (!inside.has(key)) ACTIONS[ring.type]?.run(target);
  });
  inside = now;
});

register("renderWorld", () => {
  if (!config.showRings || !isAllowedServer()) return;
  let area = getArea();
  if (!area) return;

  let color = toRGB(config.ringColor);
  getWorldRings(area).forEach(({ ring, position: [x, y, z], target }) => {
    drawBox(x + 0.1, y, z + 0.1, 0.8, 0.05, color, false);
    drawLabel(ring.type, x + 0.5, y + 0.6, z + 0.5);
    if (target) drawLine([[x + 0.5, y + 1.6, z + 0.5], [target[0] + 0.5, target[1] + 0.5, target[2] + 0.5]], color, false, 1);
  });
});

register("worldUnload", () => inside.clear());

function addRing(type) {
  let area = getArea();
  if (!area) return ChatLib.chat(PREFIX + "&cStand in an identified dungeon room or the boss first.");

  let target = null;
  if (ACTIONS[type].aims) {
    let looking = Player.lookingAt();
    target = looking instanceof Block ? [looking.getX(), looking.getY(), looking.getZ()] : getLookPoint();
    target = toAreaCoords(area, target);
  }

  let list = rings.get(area);
  list.push({ type, position: toAreaCoords(area, playerBlock()), target });
  rings.set(area, list);
  // Don't fire the ring we are standing in right away
  inside.add(area.key + (list.length - 1));
  ChatLib.chat(PREFIX + `&aAdded &e${type}&a ring ${list.length} in &e${area.key}&a.`);
}

function removeClosest() {
  let area = getArea();
  if (!area) return ChatLib.chat(PREFIX + "&cStand in an identified dungeon room or the boss first.");

  let [px, py, pz] = playerBlock();
  let closest = getWorldRings(area)
    .map((r) => ({ ...r, distance: Math.hypot(r.position[0] - px, r.position[1] - py, r.position[2] - pz) }))
    .filter((r) => r.distance <= 3)
    .sort((a, b) => a.distance - b.distance)[0];
  if (!closest) return ChatLib.chat(PREFIX + "&cNo ring within 3 blocks.");

  let list = rings.get(area);
  list.splice(closest.index, 1);
  rings.set(area, list);
  inside.clear();
  ChatLib.chat(PREFIX + `&aRemoved the &e${closest.ring.type}&a ring.`);
}

const HELP = [
  "&e/ar &7- open the settings",
  `&e/ar add <${Object.keys(ACTIONS).join("|")}> &7- add a ring where you stand, aiming rings use the block you look at`,
  "&e/ar remove &7- remove the closest ring",
  "&e/ar clear &7- remove every ring in this room or boss",
  "&e/ar list &7- list the rings here",
  ...Object.entries(ACTIONS).map(([name, action]) => `  &d${name} &7- ${action.help}`)
];

register("command", (sub, type) => {
  if (!isAllowedServer()) return ChatLib.chat(PREFIX + "&cAutoRoutes does not run on Hypixel.");
  let area = getArea();

  switch ((sub || "").toLowerCase()) {
    case "":
    case "settings":
      return config.openGUI();
    case "add":
      if (!ACTIONS[(type || "").toLowerCase()]) return ChatLib.chat(PREFIX + `&cUsage: /ar add <${Object.keys(ACTIONS).join("|")}>`);
      return addRing(type.toLowerCase());
    case "remove":
      return removeClosest();
    case "clear":
      if (!area) return ChatLib.chat(PREFIX + "&cStand in an identified dungeon room or the boss first.");
      rings.set(area, []);
      releaseAll();
      return ChatLib.chat(PREFIX + "&aCleared every ring here.");
    case "list":
      if (!area) return ChatLib.chat(PREFIX + "&cNot in a dungeon area.");
      ChatLib.chat(PREFIX + `&e${area.key}&7: &a${rings.get(area).length}&7 rings`);
      return rings.get(area).forEach((ring, i) => ChatLib.chat(`&7${i + 1}. &d${ring.type} &7at ${ring.position.join(", ")}`));
    default:
      ChatLib.chat(PREFIX + "&aCommands:");
      HELP.forEach((line) => ChatLib.chat(line));
  }
}).setName("autoroutes").setAliases("ar");
