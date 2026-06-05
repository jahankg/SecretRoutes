import { PREFIX } from "./prefix";

// Essential is optional, fall back to chat messages if it is not installed
let notifications = null;
try {
  notifications = Java.type("gg.essential.api.EssentialAPI").getNotifications();
} catch (e) {
  notifications = null;
}

/**
 * Shows a message as an Essential pop-up, or in chat
 * @param {String} message
 * @param {Boolean} popup use an Essential notification when available
 */
export function notify(message, popup = true) {
  if (popup && notifications) {
    try {
      notifications.push("Secret Routes", ChatLib.removeFormatting(message));
      return;
    } catch (e) {
      // Fall through to chat
    }
  }
  ChatLib.chat(PREFIX + message);
}
