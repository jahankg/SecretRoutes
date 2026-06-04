import config from "../config";
import { inDungeon } from "../Utils/bettermap";
import { PREFIX } from "../Utils/prefix";

// Secret chests only open a GUI if you click them without sneaking
let lastContainer = null;

register("tick", () => {
  let name = Player.getContainer()?.getName() ?? null;
  if (name === lastContainer) return;
  lastContainer = name;

  if (name !== "Chest" && name !== "Large Chest") return;
  if (!config.sneakClickReminder || !inDungeon()) return;

  ChatLib.chat(PREFIX + "Remember to &bsneak&r click chests!");
});
