/**
 * Small wrapper around the dungeon map BetterMap keeps while you are in a dungeon.
 * BetterMap does the room scanning and shares collected secrets with party members
 * over its socket, so everything here just reads from it.
 */

/**
 * @returns {Object|undefined} BetterMap's DungeonMap, only set while in a dungeon
 */
export const getDungeon = () => global.betterMapCurrentSettings?.currentDungeon;

export const inDungeon = () => !!getDungeon();

/**
 * @returns {Object|undefined} the BetterMap Room the player is standing in
 */
export const getCurrentRoom = () => getDungeon()?.getCurrentRoom();

/**
 * Every secret of a room in world coordinates. Empty until BetterMap has found the
 * room's rotation, so waypoints never show up in the wrong place.
 * @returns {Array<{type: String, x: Number, y: Number, z: Number, collected: Boolean}>}
 */
export function getSecrets(room) {
  if (!room?.data?.secret_coords || !room.corner) return [];

  let collected = room.dungeon?.collectedSecrets;
  let secrets = [];
  Object.entries(room.data.secret_coords).forEach(([type, positions]) => {
    positions.forEach((position) => {
      let real = room.getRealCoord(position);
      if (!real) return;
      let [x, y, z] = real;
      secrets.push({ type, x, y, z, collected: !!collected?.has(x + "," + y + "," + z) });
    });
  });
  return secrets;
}

/**
 * Whether every secret in the room has been found, going by the action bar count
 */
export const isRoomDone = (room) => room.maxSecrets > 0 && room.currentSecrets >= room.maxSecrets;
