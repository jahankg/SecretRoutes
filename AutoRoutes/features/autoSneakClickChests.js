import config from "../config";
import { Keys, setKey } from "../Utils/input";
import { isAllowedServer } from "../Utils/server";
import { inDungeon } from "../../SecretRoutes/Utils/bettermap";

let sneaking = false;

function setSneaking(state) {
  if (sneaking === state) return;
  sneaking = state;
  setKey(Keys.sneak, state);
}

register("tick", () => {
  if (!config.autoSneakClickChests || !isAllowedServer() || Client.isInGui() || !inDungeon()) return setSneaking(false);

  let target = Player.lookingAt();
  setSneaking(target instanceof Block && target.type.getRegistryName() === "minecraft:chest");
});
