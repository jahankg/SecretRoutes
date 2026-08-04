import config from "../config";
import { getCurrentRoom } from "../Utils/bettermap";

register("renderOverlay", () => {
  if (!config.roomHud) return;
  let room = getCurrentRoom();
  if (!room?.name) return;

  let lines = [
    `&e${room.name}`,
    `&7Secrets: &a${room.currentSecrets}&7/&a${room.maxSecrets}`
  ];

  Renderer.retainTransforms(true);
  Renderer.translate(10, 10);
  lines.forEach((line, i) => Renderer.drawStringWithShadow(line, 0, i * 10));
  Renderer.retainTransforms(false);
});
