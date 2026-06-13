import config from "../config";
import { getCurrentRoom, getSecrets, isRoomDone } from "../Utils/bettermap";
import { drawBox } from "../Utils/render";

// How each secret type is drawn: box size, offset from the block corner and color
const STYLES = {
  chest: { size: 0.875, offset: 0.0625, yOffset: 0, color: [0, 1, 0] },
  item: { size: 0.5, offset: 0.25, yOffset: 0, color: [0, 0, 1] },
  wither: { size: 0.5, offset: 0.25, yOffset: 0, color: [1, 0, 1] },
  redstone_key: { size: 0.5, offset: 0.25, yOffset: 0, color: [1, 0, 0] },
  bat: { size: 0.5, offset: 0.25, yOffset: 0.25, color: [0, 1, 1] }
};

function isTypeShown(type) {
  switch (type) {
    case "chest": return config.showChests;
    case "item": return config.showItems;
    case "wither":
    case "redstone_key": return config.showEssence;
    case "bat": return config.showBats;
    default: return false;
  }
}

/**
 * Secrets in the current room that still need to be collected and are turned on in the config
 */
function getRemainingSecrets() {
  let room = getCurrentRoom();
  if (!room || isRoomDone(room)) return [];
  return getSecrets(room).filter((secret) => !secret.collected && isTypeShown(secret.type) && STYLES[secret.type]);
}

register("renderWorld", () => {
  if (!config.secretWaypoints) return;

  getRemainingSecrets().forEach(({ type, x, y, z }) => {
    let style = STYLES[type];
    drawBox(x + style.offset, y + style.yOffset, z + style.offset, style.size, style.size, style.color);
  });
});
