/**
 * Registers a command that takes an item out of your sacks with /gfs
 * @param {String} name
 * @param {Array<String>} aliases
 * @param {String} item the SkyBlock item id
 * @param {Number} amount
 */
function sackCommand(name, aliases, item, amount) {
  register("command", () => ChatLib.command(`gfs ${item} ${amount}`)).setName(name).setAliases(...aliases);
}

sackCommand("spiritleap", ["sl", "spl", "leaps"], "spirit_leap", 16);
sackCommand("enderpearl", ["ep", "pearls"], "ender_pearl", 16);
sackCommand("superboom", ["boom", "tnt"], "superboom_tnt", 64);
