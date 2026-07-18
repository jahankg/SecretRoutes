import config from "../config";
import { getCurrentRoom } from "../Utils/bettermap";
import { drawLine, getEyePosition, toRGB } from "../Utils/render";
import { getRemainingSecrets } from "./secretWaypoints";
import { getCustomRoute } from "./customRoutes";

const distanceSq = ([x1, y1, z1], [x2, y2, z2]) => (x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2;

/**
 * Orders points by always walking to the closest one next. Not the shortest route,
 * but close enough for a single room and cheap enough to run every frame.
 */
export function nearestNeighbourRoute(start, points) {
  let left = [...points];
  let route = [];
  let current = start;
  while (left.length) {
    let closest = 0;
    for (let i = 1; i < left.length; i++) {
      if (distanceSq(current, left[i]) < distanceSq(current, left[closest])) closest = i;
    }
    current = left.splice(closest, 1)[0];
    route.push(current);
  }
  return route;
}

register("renderWorld", () => {
  if (config.routeLine === 0) return;
  if (config.customRoutes && getCustomRoute(getCurrentRoom())) return; // The custom route is drawn instead

  let points = getRemainingSecrets().map(({ x, y, z }) => [x + 0.5, y + 0.5, z + 0.5]);
  if (!points.length) return;

  let eye = getEyePosition();
  let route = nearestNeighbourRoute(eye, points);
  if (config.routeLine === 1) route = route.slice(0, 1);

  drawLine([eye, ...route], toRGB(config.routeColor), config.throughWalls);
});
