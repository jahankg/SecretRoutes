import config from "../config";
import { getCurrentRoom } from "../Utils/bettermap";
import { drawBox, drawLine, toRGB } from "../Utils/render";
import { PREFIX } from "../Utils/prefix";

const FILE = "routes.json";

/** @type {Object<String, Array<[Number, Number, Number]>>} room name -> points relative to the room */
let routes = {};
try {
  routes = JSON.parse(FileLib.read("SecretRoutes", FILE) || "{}");
} catch (e) {
  console.error(`[SecretRoutes] Could not read ${FILE}: ${e}`);
}

const save = () => FileLib.write("SecretRoutes", FILE, JSON.stringify(routes, null, 2));

/**
 * @returns {Array<[Number, Number, Number]>|undefined} the recorded route of a room in world coordinates
 */
export function getCustomRoute(room) {
  if (!room?.name || !room.corner || !routes[room.name]?.length) return undefined;
  let points = routes[room.name].map((point) => room.getRealCoord(point));
  return points.every((point) => point) ? points : undefined;
}

function getRouteRoom() {
  let room = getCurrentRoom();
  if (!room?.name || !room.corner) {
    ChatLib.chat(PREFIX + "&cStand in an identified dungeon room first.");
    return null;
  }
  return room;
}

/**
 * Adds the block you are looking at, or the block you are standing on, to the route of the room
 */
export function addPoint() {
  let room = getRouteRoom();
  if (!room) return;

  let target = Player.lookingAt();
  let position = target instanceof Block
    ? [target.getX(), target.getY(), target.getZ()]
    : [Math.floor(Player.getX()), Math.floor(Player.getY()) - 1, Math.floor(Player.getZ())];

  routes[room.name] = routes[room.name] || [];
  routes[room.name].push(room.getRoomCoord(position));
  save();
  ChatLib.chat(PREFIX + `&aAdded point ${routes[room.name].length} to &e${room.name}&a.`);
}

export function undoPoint() {
  let room = getRouteRoom();
  if (!room) return;
  if (!routes[room.name]?.length) return ChatLib.chat(PREFIX + "&cThis room has no route.");

  routes[room.name].pop();
  if (!routes[room.name].length) delete routes[room.name];
  save();
  ChatLib.chat(PREFIX + `&aRemoved the last point from &e${room.name}&a.`);
}

export function clearRoute() {
  let room = getRouteRoom();
  if (!room) return;

  delete routes[room.name];
  save();
  ChatLib.chat(PREFIX + `&aCleared the route of &e${room.name}&a.`);
}

const addPointKey = new KeyBind("Add Route Point", Keyboard.KEY_NONE, "Secret Routes");
register("tick", () => {
  if (addPointKey.isPressed()) addPoint();
});

register("renderWorld", () => {
  if (!config.customRoutes) return;
  let route = getCustomRoute(getCurrentRoom());
  if (!route) return;

  let color = toRGB(config.customRouteColor);
  drawLine(route.map(([x, y, z]) => [x + 0.5, y + 1.1, z + 0.5]), color, config.throughWalls);
  route.forEach(([x, y, z]) => drawBox(x + 0.3, y + 1, z + 0.3, 0.4, 0.2, color, config.throughWalls));
});
