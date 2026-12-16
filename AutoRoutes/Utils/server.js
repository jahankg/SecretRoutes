import { PREFIX } from "./prefix";

// AutoRoutes is made for dungeon simulator servers. Everything in it checks this first,
// so none of it can run on Hypixel.
const BLOCKED = ["hypixel"];

let allowed = false;
let lastCheck = 0;
let warned = false;

export function isAllowedServer() {
  if (Date.now() - lastCheck > 2000) {
    lastCheck = Date.now();
    let ip = String(Server.getIP() || "").toLowerCase();
    allowed = !BLOCKED.some((name) => ip.includes(name));
  }
  return allowed;
}

register("worldLoad", () => {
  lastCheck = 0;
  warned = false;
});

register("step", () => {
  if (warned || !World.isLoaded() || isAllowedServer()) return;
  warned = true;
  ChatLib.chat(PREFIX + "&cDisabled, AutoRoutes does not run on Hypixel.");
}).setDelay(2);
