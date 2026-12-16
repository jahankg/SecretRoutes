import { getCurrentRoom, getDungeon } from "../../SecretRoutes/Utils/bettermap";

/**
 * Where saved edits and rings belong. In a dungeon room everything is stored relative to the room,
 * using BetterMap's room corner and rotation, so it lines up however the room is placed.
 * In the boss room the coordinates never change, so they are stored as they are, per floor.
 * @typedef {{key: String, room: Object|null}} Area
 */

// The dungeon grid is at negative x and z, the boss rooms are not
const inBossRoom = () => !(Player.getX() < 0 && Player.getZ() < 0);

/**
 * @returns {Area|null} the area the player is in, or null if it can't be used yet
 */
export function getArea() {
  if (!getDungeon()) return null;

  if (inBossRoom()) {
    let floor = global.betterMapDataLoaderThing?.dungeonFloor;
    return floor ? { key: "boss:" + floor, room: null } : null;
  }

  let room = getCurrentRoom();
  if (!room?.name || !room.corner) return null;
  return { key: "room:" + room.name, room };
}

/**
 * @param {Area} area
 * @param {[Number, Number, Number]} position world block coordinates
 * @returns {[Number, Number, Number]} coordinates to save
 */
export const toAreaCoords = (area, position) => area.room ? area.room.getRoomCoord(position) : position.map(Math.floor);

/**
 * @param {Area} area
 * @param {[Number, Number, Number]} position saved coordinates
 * @returns {[Number, Number, Number]} world block coordinates
 */
export const toWorldCoords = (area, position) => area.room ? area.room.getRealCoord(position) : position;

/**
 * A small JSON store of lists per area, saved in the module folder
 */
export class AreaStore {
  constructor(file) {
    this.file = file;
    this.data = {};
    try {
      this.data = JSON.parse(FileLib.read("AutoRoutes", file) || "{}");
    } catch (e) {
      console.error(`[AutoRoutes] Could not read ${file}: ${e}`);
    }
  }

  get(area) {
    return this.data[area.key] || [];
  }

  set(area, list) {
    if (list.length) this.data[area.key] = list;
    else delete this.data[area.key];
    FileLib.write("AutoRoutes", this.file, JSON.stringify(this.data, null, 2));
  }
}
