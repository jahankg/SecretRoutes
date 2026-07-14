import config from "../config";
import { getCurrentRoom, getSecrets, isRoomDone } from "../Utils/bettermap";
import { drawBox, drawLabel, toRGB } from "../Utils/render";

// How each secret type is drawn: box size, offset from the block corner and label
const STYLES = {
  chest: { size: 0.875, offset: 0.0625, yOffset: 0, label: "Chest" },
  item: { size: 0.5, offset: 0.25, yOffset: 0, label: "Item" },
  wither: { size: 0.5, offset: 0.25, yOffset: 0, label: "Wither Essence" },
  redstone_key: { size: 0.5, offset: 0.25, yOffset: 0, label: "Redstone Key" },
  bat: { size: 0.5, offset: 0.25, yOffset: 0.25, label: "Bat" }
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

function getColor(type) {
  switch (type) {
    case "chest": return config.chestColor;
    case "item": return config.itemColor;
    case "wither": return config.essenceColor;
    case "redstone_key": return config.redstoneKeyColor;
    default: return config.batColor;
  }
}

/**
 * Secrets in the current room that still need to be collected and are turned on in the config
 */
export function getRemainingSecrets() {
  let room = getCurrentRoom();
  if (!room || isRoomDone(room)) return [];
  return getSecrets(room).filter((secret) => !secret.collected && isTypeShown(secret.type) && STYLES[secret.type]);
}

register("renderWorld", () => {
  if (!config.secretWaypoints) return;

  getRemainingSecrets().forEach(({ type, x, y, z }) => {
    let style = STYLES[type];
    drawBox(x + style.offset, y + style.yOffset, z + style.offset, style.size, style.size, toRGB(getColor(type)), config.throughWalls);
    if (config.waypointLabels) drawLabel(style.label, x + 0.5, y + 1.5, z + 0.5);
  });
});
