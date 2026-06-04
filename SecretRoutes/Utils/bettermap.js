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
