import config from "../config";
import { getCurrentRoom, inDungeon, isRoomDone } from "../Utils/bettermap";
import { PREFIX } from "../Utils/prefix";

// Rooms that were already announced this run
let announced = new Set();

register("step", () => {
  if (!inDungeon()) {
    announced.clear();
    return;
  }
  if (!config.roomDoneAlert) return;

  let room = getCurrentRoom();
  if (!room?.name || announced.has(room.name) || !isRoomDone(room)) return;

  announced.add(room.name);
  ChatLib.chat(PREFIX + `&aAll secrets found in &e${room.name}&a!`);
  World.playSound("random.successful_hit", 1, 1);
}).setFps(4);
