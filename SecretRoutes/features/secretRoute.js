import config from "../config";
import { drawLine, getEyePosition, toRGB } from "../Utils/render";
import { getRemainingSecrets } from "./secretWaypoints";

const distanceSq = ([x1, y1, z1], [x2, y2, z2]) => (x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2;

register("renderWorld", () => {
  if (config.routeLine === 0) return;

  let points = getRemainingSecrets().map(({ x, y, z }) => [x + 0.5, y + 0.5, z + 0.5]);
  if (!points.length) return;

  let eye = getEyePosition();
  let closest = points.reduce((best, point) => distanceSq(eye, point) < distanceSq(eye, best) ? point : best);

  drawLine([eye, closest], toRGB(config.routeColor), config.throughWalls);
});
