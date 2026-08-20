import config from "../config";
import { getCurrentRoom, getSecrets } from "../Utils/bettermap";
import { PREFIX } from "../Utils/prefix";
import { addPoint, clearRoute, undoPoint } from "./customRoutes";

const HELP = [
  "&e/secretroutes &7- open the settings",
  "&e/secretroutes room &7- info about the room you are in",
  "&e/secretroutes route add&7|&eundo&7|&eclear &7- record a route for the room",
  "&e/placepoint &7- room coordinates of the block you look at",
  "&e/spiritleap&7, &e/enderpearl&7, &e/superboom [amount] &7- take items from your sacks"
];

function roomInfo() {
  let room = getCurrentRoom();
  if (!room?.name) return ChatLib.chat(PREFIX + "&cYou are not in an identified dungeon room.");

  let secrets = getSecrets(room);
  ChatLib.chat(PREFIX + `&e${room.name} &7(${room.data?.type ?? "?"}, ${room.data?.shape ?? "?"})`);
  ChatLib.chat(`&7Secrets: &a${room.currentSecrets}&7/&a${room.maxSecrets} &7| Crypts: &a${room.data?.crypts ?? "?"}`);
  ChatLib.chat(`&7Waypoints: &a${secrets.filter((s) => !s.collected).length}&7 left of &a${secrets.length}`);
  if (room.rotation === undefined || room.rotation === null) ChatLib.chat("&7Rotation not found yet, walk around the room.");
}

register("command", (...args) => {
  let [sub, action] = args.map((arg) => (arg || "").toLowerCase());

  switch (sub) {
    case "":
    case "config":
    case "settings":
      config.openGUI();
      break;
    case "room":
      roomInfo();
      break;
    case "route":
      if (action === "add") addPoint();
      else if (action === "undo") undoPoint();
      else if (action === "clear") clearRoute();
      else ChatLib.chat(PREFIX + "&cUsage: /secretroutes route <add|undo|clear>");
      break;
    default:
      ChatLib.chat(PREFIX + "&aCommands:");
      HELP.forEach((line) => ChatLib.chat(line));
  }
}).setName("secretroutes").setAliases("sroutes");
