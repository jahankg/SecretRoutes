import config from "../config";
import { AreaStore, getArea, toAreaCoords, toWorldCoords } from "../Utils/area";
import { getBlock, getTargetBlock, setBlock } from "../Utils/blocks";
import { PREFIX } from "../Utils/prefix";
import { isAllowedServer } from "../Utils/server";
import { drawBox } from "../../SecretRoutes/Utils/render";

const COLORS = ["white", "orange", "magenta", "lightblue", "yellow", "lime", "pink", "gray",
  "lightgray", "cyan", "purple", "blue", "brown", "green", "red", "black"];

// Brush name -> [block id, takes a color]
const BRUSHES = {
  air: [0, false],
  glass: [20, false],
  sg: [95, true],
  stainedglass: [95, true],
  pane: [160, true],
  wool: [35, true],
  clay: [159, true],
  stone: [1, false],
  barrier: [166, false],
  slab: [44, false]
};

// Each edit is [x, y, z, id, meta, originalId, originalMeta], x/y/z relative to the area
const edits = new AreaStore("edits.json");

let enabled = false;
let brush = { name: "air", id: 0, meta: 0 };

function setBrush(name, color) {
  let [id, colored] = BRUSHES[name];
  let meta = 0;
  if (colored && color !== undefined) {
    meta = COLORS.indexOf(color.toLowerCase());
    if (meta === -1) meta = parseInt(color);
    if (!(meta >= 0 && meta <= 15)) return ChatLib.chat(PREFIX + `&cUnknown color. Colors: ${COLORS.join(", ")}`);
  }
  brush = { name: colored && color !== undefined ? `${name} ${COLORS[meta]}` : name, id, meta };
  enabled = true;
  ChatLib.chat(PREFIX + `&aEdit mode on, brush: &e${brush.name}&a. Right click to place, left click to remove.`);
}

/**
 * Saves an edit and applies it right away
 */
function edit(x, y, z, id, meta) {
  let area = getArea();
  if (!area) return ChatLib.chat(PREFIX + "&cStand in an identified dungeon room or the boss first.");

  let [rx, ry, rz] = toAreaCoords(area, [x, y, z]);
  let list = edits.get(area);
  let existing = list.findIndex((e) => e[0] === rx && e[1] === ry && e[2] === rz);
  let [originalId, originalMeta] = existing === -1 ? getBlock(x, y, z) : list[existing].slice(5);
  if (existing !== -1) list.splice(existing, 1);

  // Putting back the original block just removes the edit
  if (id !== originalId || meta !== originalMeta) list.push([rx, ry, rz, id, meta, originalId, originalMeta]);
  edits.set(area, list);
  setBlock(x, y, z, id, meta);
}

function restore(area, entries) {
  entries.forEach(([rx, ry, rz, , , originalId, originalMeta]) => {
    let [x, y, z] = toWorldCoords(area, [rx, ry, rz]);
    setBlock(x, y, z, originalId, originalMeta);
  });
}

// Right click places the brush against the face you click, or removes the block with the air brush
register("playerInteract", (action, position, event) => {
  if (!enabled || !isAllowedServer() || String(action) !== "RIGHT_CLICK_BLOCK") return;
  let target = getTargetBlock();
  if (!target) return;
  cancel(event);

  if (brush.id === 0) return edit(target.x, target.y, target.z, 0, 0);
  let [dx, dy, dz] = target.face;
  edit(target.x + dx, target.y + dy, target.z + dz, brush.id, brush.meta);
});

// Left click always removes
register("hitBlock", (block, event) => {
  if (!enabled || !isAllowedServer()) return;
  cancel(event);
  edit(block.getX(), block.getY(), block.getZ(), 0, 0);
});

// The server resends real blocks when chunks reload, so keep putting the edits back
register("step", () => {
  if (!isAllowedServer()) return;
  let area = getArea();
  if (!area) return;

  edits.get(area).forEach(([rx, ry, rz, id, meta]) => {
    let position = toWorldCoords(area, [rx, ry, rz]);
    if (!position) return;
    let [currentId, currentMeta] = getBlock(...position);
    if (currentId !== id || currentMeta !== meta) setBlock(...position, id, meta);
  });
}).setFps(4);

register("renderWorld", () => {
  if (!enabled || !config.showEdits || !isAllowedServer()) return;
  let area = getArea();
  if (!area) return;

  edits.get(area).forEach(([rx, ry, rz, id]) => {
    let position = toWorldCoords(area, [rx, ry, rz]);
    if (position) drawBox(...position, 1, 1, id === 0 ? [1, 0.3, 0.3] : [0.3, 1, 0.3], false);
  });
});

register("command", (sub, color) => {
  if (!isAllowedServer()) return ChatLib.chat(PREFIX + "&cEdit mode does not run on Hypixel.");
  let name = (sub || "").toLowerCase();

  if (!name) {
    enabled = !enabled;
    return ChatLib.chat(PREFIX + (enabled ? `&aEdit mode on, brush: &e${brush.name}` : "&cEdit mode off"));
  }
  if (name in BRUSHES) return setBrush(name, color);

  let area = getArea();
  switch (name) {
    case "undo": {
      if (!area || !edits.get(area).length) return ChatLib.chat(PREFIX + "&cNothing to undo here.");
      let list = edits.get(area);
      restore(area, [list.pop()]);
      edits.set(area, list);
      return ChatLib.chat(PREFIX + "&aUndid the last edit.");
    }
    case "clear":
      if (!area) return ChatLib.chat(PREFIX + "&cStand in an identified dungeon room or the boss first.");
      restore(area, edits.get(area));
      edits.set(area, []);
      return ChatLib.chat(PREFIX + "&aCleared every edit here.");
    case "list":
      return ChatLib.chat(PREFIX + (area ? `&e${area.key}&7: &a${edits.get(area).length}&7 edits` : "&cNot in a dungeon area."));
    default:
      ChatLib.chat(PREFIX + "&aEdit mode:");
      [
        "&e/em &7- toggle edit mode",
        `&e/em <${Object.keys(BRUSHES).join("|")}> [color] &7- pick a brush`,
        "&e/em undo&7, &e/em clear&7, &e/em list &7- manage the edits of this room or boss"
      ].forEach((line) => ChatLib.chat(line));
  }
}).setName("em").setAliases("editmode");
