import { PREFIX } from "../Utils/prefix";

const HELP = [
  "&e/secretroutes &7- shows this list"
];

register("command", (...args) => {
  let [sub] = args.map((arg) => (arg || "").toLowerCase());

  switch (sub) {
    default:
      ChatLib.chat(PREFIX + "&aCommands:");
      HELP.forEach((line) => ChatLib.chat(line));
  }
}).setName("secretroutes").setAliases("sroutes");
