const MCBlock = Java.type("net.minecraft.block.Block");
const MCBlockPos = Java.type("net.minecraft.util.BlockPos");

/**
 * Changes a block on the client only, the server never sees it
 */
export function setBlock(x, y, z, id, meta = 0) {
  let state = MCBlock.func_149729_e(id).func_176203_a(meta); // getBlockById, getStateFromMeta
  World.getWorld().func_175656_a(new MCBlockPos(x, y, z), state); // setBlockState
}

export const setBlockToAir = (x, y, z) => setBlock(x, y, z, 0);

/**
 * @returns {[Number, Number]} block id and metadata
 */
export function getBlock(x, y, z) {
  let block = World.getBlockAt(x, y, z);
  return [block.type.getID(), block.getMetadata()];
}

/**
 * The block the crosshair is on and the side that was hit
 * @returns {{x: Number, y: Number, z: Number, face: [Number, Number, Number]}|null}
 */
export function getTargetBlock() {
  let hit = Client.getMinecraft().field_71476_x; // objectMouseOver
  if (!hit || String(hit.field_72313_a) !== "BLOCK") return null; // typeOfHit

  let pos = hit.func_178782_a(); // getBlockPos
  let side = hit.field_178784_b; // sideHit
  return {
    x: pos.func_177958_n(),
    y: pos.func_177956_o(),
    z: pos.func_177952_p(),
    face: [side.func_82601_c(), side.func_96559_d(), side.func_82599_e()]
  };
}
