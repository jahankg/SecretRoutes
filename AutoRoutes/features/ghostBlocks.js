import config from "../config";
import { setBlockToAir } from "../Utils/blocks";
import { isAllowedServer } from "../Utils/server";

// Secrets and other blocks that should never be removed
const EXCLUDED = new Set([
  "minecraft:lever",
  "minecraft:stone_button",
  "minecraft:chest",
  "minecraft:trapped_chest",
  "minecraft:skull",
  "minecraft:bedrock",
  "minecraft:barrier"
]);

const ghostKey = new KeyBind("Ghost Block", Keyboard.KEY_NONE, "AutoRoutes");

register("tick", () => {
  if (!config.ghostBlocks || !ghostKey.isKeyDown() || !isAllowedServer()) return;

  let target = Player.lookingAt();
  if (!(target instanceof Block) || EXCLUDED.has(target.type.getRegistryName())) return;
  setBlockToAir(target.getX(), target.getY(), target.getZ());
});
