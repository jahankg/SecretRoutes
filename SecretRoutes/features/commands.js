import config from "../config";
import { PREFIX } from "../Utils/prefix";

const HELP = [
  "&e/secretroutes &7- open the settings",
  "&e/spiritleap&7, &e/enderpearl&7, &e/superboom [amount] &7- take items from your sacks"
];

register("command", (...args) => {
  let [sub] = args.map((arg) => (arg || "").toLowerCase());

  switch (sub) {
    case "":
    case "config":
    case "settings":
      config.openGUI();
      break;
    default:
      ChatLib.chat(PREFIX + "&aCommands:");
      HELP.forEach((line) => ChatLib.chat(line));
  }
}).setName("secretroutes").setAliases("sroutes");
