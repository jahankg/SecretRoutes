const GL11 = Java.type("org.lwjgl.opengl.GL11");
const GlStateManager = Java.type("net.minecraft.client.renderer.GlStateManager");

function beginLines(width) {
  GL11.glBlendFunc(770, 771);
  GL11.glEnable(GL11.GL_BLEND);
  GL11.glLineWidth(width);
  GL11.glDisable(GL11.GL_TEXTURE_2D);
  GL11.glDisable(GL11.GL_DEPTH_TEST);
  GL11.glDepthMask(false);
  GlStateManager.func_179094_E(); // pushMatrix
}

function endLines() {
  GlStateManager.func_179121_F(); // popMatrix
  GL11.glEnable(GL11.GL_TEXTURE_2D);
  GL11.glEnable(GL11.GL_DEPTH_TEST);
  GL11.glDepthMask(true);
  GL11.glDisable(GL11.GL_BLEND);
}

/**
 * Draws a line through a list of points. Call from a renderWorld trigger.
 * @param {Array<[Number, Number, Number]>} points
 * @param {[Number, Number, Number]} color red, green and blue from 0-1
 */
function drawLine(points, [r, g, b], width = 2) {
  if (points.length < 2) return;
  beginLines(width);
  Tessellator.begin(GL11.GL_LINE_STRIP).colorize(r, g, b, 1);
  points.forEach(([x, y, z]) => Tessellator.pos(x, y, z));
  Tessellator.draw();
  endLines();
}

/**
 * Draws the outline of a box. Call from a renderWorld trigger.
 * @param {Number} x
 * @param {Number} y
 * @param {Number} z
 * @param {Number} w width of the box along x and z
 * @param {Number} h height of the box
 * @param {[Number, Number, Number]} color red, green and blue from 0-1
 */
export function drawBox(x, y, z, w, h, color) {
  drawLine([
    [x + w, y + h, z + w], [x + w, y + h, z], [x, y + h, z], [x, y + h, z + w], [x + w, y + h, z + w],
    [x + w, y, z + w], [x + w, y, z], [x, y, z], [x, y, z + w], [x, y, z], [x, y + h, z], [x, y, z],
    [x + w, y, z], [x + w, y + h, z], [x + w, y, z], [x + w, y, z + w], [x, y, z + w], [x, y + h, z + w],
    [x + w, y + h, z + w]
  ], color, 3);
}

/**
 * @param {java.awt.Color} color
 * @returns {[Number, Number, Number]}
 */
export const toRGB = (color) => [color.getRed() / 255, color.getGreen() / 255, color.getBlue() / 255];
