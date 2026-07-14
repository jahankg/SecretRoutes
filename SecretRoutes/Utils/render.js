const GL11 = Java.type("org.lwjgl.opengl.GL11");
const GlStateManager = Java.type("net.minecraft.client.renderer.GlStateManager");

function beginLines(width, phase) {
  GL11.glBlendFunc(770, 771);
  GL11.glEnable(GL11.GL_BLEND);
  GL11.glLineWidth(width);
  GL11.glDisable(GL11.GL_TEXTURE_2D);
  if (phase) GL11.glDisable(GL11.GL_DEPTH_TEST);
  GL11.glDepthMask(false);
  GlStateManager.func_179094_E(); // pushMatrix
}

function endLines(phase) {
  GlStateManager.func_179121_F(); // popMatrix
  GL11.glEnable(GL11.GL_TEXTURE_2D);
  if (phase) GL11.glEnable(GL11.GL_DEPTH_TEST);
  GL11.glDepthMask(true);
  GL11.glDisable(GL11.GL_BLEND);
}

/**
 * Draws a line through a list of points. Call from a renderWorld trigger.
 * @param {Array<[Number, Number, Number]>} points
 * @param {[Number, Number, Number]} color red, green and blue from 0-1
 * @param {Boolean} phase draw through walls
 */
export function drawLine(points, [r, g, b], phase = true, width = 2) {
  if (points.length < 2) return;
  beginLines(width, phase);
  Tessellator.begin(GL11.GL_LINE_STRIP).colorize(r, g, b, 1);
  points.forEach(([x, y, z]) => Tessellator.pos(x, y, z));
  Tessellator.draw();
  endLines(phase);
}

/**
 * Draws the outline of a box. Call from a renderWorld trigger.
 * @param {Number} x
 * @param {Number} y
 * @param {Number} z
 * @param {Number} w width of the box along x and z
 * @param {Number} h height of the box
 * @param {[Number, Number, Number]} color red, green and blue from 0-1
 * @param {Boolean} phase draw through walls
 */
export function drawBox(x, y, z, w, h, color, phase = true) {
  drawLine([
    [x + w, y + h, z + w], [x + w, y + h, z], [x, y + h, z], [x, y + h, z + w], [x + w, y + h, z + w],
    [x + w, y, z + w], [x + w, y, z], [x, y, z], [x, y, z + w], [x, y, z], [x, y + h, z], [x, y, z],
    [x + w, y, z], [x + w, y + h, z], [x + w, y, z], [x + w, y, z + w], [x, y, z + w], [x, y + h, z + w],
    [x + w, y + h, z + w]
  ], color, phase, 3);
}

/**
 * Draws a floating text label in the world. Call from a renderWorld trigger.
 */
export function drawLabel(text, x, y, z) {
  Tessellator.drawString(text, x, y, z);
}

/**
 * @param {java.awt.Color} color
 * @returns {[Number, Number, Number]}
 */
export const toRGB = (color) => [color.getRed() / 255, color.getGreen() / 255, color.getBlue() / 255];

/**
 * @returns {[Number, Number, Number]} the player's eye position, interpolated for smooth rendering
 */
export const getEyePosition = () => [Player.getRenderX(), Player.getRenderY() + Player.getPlayer().func_70047_e(), Player.getRenderZ()];
