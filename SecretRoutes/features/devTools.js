import { getCurrentRoom } from "../Utils/bettermap";
import { PREFIX } from "../Utils/prefix";

/**
 * Prints the block you are looking at in room relative coordinates, the same format as
 * the secret_coords in BetterMap's room data. Click the message to copy it.
 */
register("command", () => {
  let room = getCurrentRoom();
  let target = Player.lookingAt();
  if (!room?.corner) return ChatLib.chat(PREFIX + "&cStand in an identified dungeon room first.");
  if (!(target instanceof Block)) return ChatLib.chat(PREFIX + "&cLook at a block first.");

  let coords = `[${room.getRoomCoord([target.getX(), target.getY(), target.getZ()]).join(", ")}]`;
  new Message(
    new TextComponent(PREFIX + `&e${room.name ?? "Unknown room"}&7: &a${coords} &7(click to copy)`)
      .setClick("run_command", `/ct copy ${coords}`)
  ).chat();
}).setName("placepoint").setAliases("pp");
