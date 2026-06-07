import { PREFIX } from "../Utils/prefix";

/**
 * Registers a command that takes an item out of your sacks with /gfs
 * @param {String} name
 * @param {Array<String>} aliases
 * @param {String} item the SkyBlock item id
 * @param {Number} defaultAmount
 */
function sackCommand(name, aliases, item, defaultAmount) {
  register("command", (amount) => {
    let count = amount === undefined ? defaultAmount : parseInt(amount);
    if (!Number.isInteger(count) || count < 1) {
      ChatLib.chat(PREFIX + `&cUsage: /${name} [amount]`);
      return;
    }
    ChatLib.command(`gfs ${item} ${count}`);
  }).setName(name).setAliases(...aliases);
}

sackCommand("spiritleap", ["sl", "spl", "leaps"], "spirit_leap", 16);
sackCommand("enderpearl", ["ep", "pearls"], "ender_pearl", 16);
sackCommand("superboom", ["boom", "tnt"], "superboom_tnt", 64);
