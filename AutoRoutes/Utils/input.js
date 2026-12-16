const KeyBinding = Java.type("net.minecraft.client.settings.KeyBinding");
const settings = Client.getMinecraft().field_71474_y; // gameSettings

export const Keys = {
  forward: settings.field_74351_w,
  jump: settings.field_74314_A,
  sneak: settings.field_74311_E,
  use: settings.field_74313_G
};

/**
 * Holds or releases a key. Releasing keeps it down if the player is holding it themselves.
 */
export function setKey(key, down) {
  let code = key.func_151463_i(); // getKeyCode
  KeyBinding.func_74510_a(code, down || (code > 0 && Keyboard.isKeyDown(code))); // setKeyBindState
}

/**
 * Presses a key once, the game handles it on the next tick
 */
export const pressKey = (key) => KeyBinding.func_74507_a(key.func_151463_i()); // onTick

export function releaseAll() {
  Object.values(Keys).forEach((key) => setKey(key, false));
}

/**
 * Points the player's view at the middle of a block
 */
export function lookAt(x, y, z) {
  let player = Player.getPlayer();
  let dx = x + 0.5 - Player.getX();
  let dy = y + 0.5 - (Player.getY() + player.func_70047_e()); // getEyeHeight
  let dz = z + 0.5 - Player.getZ();

  player.field_70177_z = -Math.atan2(dx, dz) * 180 / Math.PI; // rotationYaw
  player.field_70125_A = -Math.atan2(dy, Math.hypot(dx, dz)) * 180 / Math.PI; // rotationPitch
}

/**
 * The block 20 blocks ahead of where the player is looking
 */
export function getLookPoint(distance = 20) {
  let yaw = Player.getYaw() * Math.PI / 180;
  let pitch = Player.getPitch() * Math.PI / 180;
  let eyeY = Player.getY() + Player.getPlayer().func_70047_e();
  return [
    Math.floor(Player.getX() - Math.sin(yaw) * Math.cos(pitch) * distance),
    Math.floor(eyeY - Math.sin(pitch) * distance),
    Math.floor(Player.getZ() + Math.cos(yaw) * Math.cos(pitch) * distance)
  ];
}

// Simple tick scheduler for actions that take more than one tick
let tasks = [];

export function schedule(ticks, fn) {
  tasks.push([ticks, fn]);
}

register("tick", () => {
  if (!tasks.length) return;
  let due = tasks.filter((task) => --task[0] <= 0);
  tasks = tasks.filter((task) => task[0] > 0);
  due.forEach(([, fn]) => fn());
});

register("worldUnload", () => {
  tasks = [];
  releaseAll();
});
