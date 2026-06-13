import { @Vigilant, @SwitchProperty, @SelectorProperty } from "Vigilance";

@Vigilant("SecretRoutes", "Secret Routes")
class Config {
  @SwitchProperty({
    name: "Secret Waypoints",
    description: "Draws a box on every secret in the room you are in",
    category: "Waypoints",
    subcategory: "Secret Waypoints"
  })
  secretWaypoints = true;

  @SwitchProperty({
    name: "Chests",
    category: "Waypoints",
    subcategory: "Secret Types"
  })
  showChests = true;

  @SwitchProperty({
    name: "Items",
    category: "Waypoints",
    subcategory: "Secret Types"
  })
  showItems = true;

  @SwitchProperty({
    name: "Wither Essence And Redstone Keys",
    category: "Waypoints",
    subcategory: "Secret Types"
  })
  showEssence = true;

  @SwitchProperty({
    name: "Bats",
    category: "Waypoints",
    subcategory: "Secret Types"
  })
  showBats = true;

  @SwitchProperty({
    name: "Reminder To Sneak Click Chests",
    description: "Reminds you if you open a chest in dungeons without sneaking",
    category: "Dungeons",
    subcategory: "Sneak Click Chests"
  })
  sneakClickReminder = true;

  @SelectorProperty({
    name: "Sneak Click Chests Notification",
    description: "How the reminder is shown. Essential pop-ups fall back to chat if Essential is not installed",
    category: "Dungeons",
    subcategory: "Sneak Click Chests",
    options: ["Essential", "Chat"]
  })
  sneakClickNotification = 0;

  constructor() {
    this.initialize(this);

    this.addDependency("Sneak Click Chests Notification", "Reminder To Sneak Click Chests");
  }
}

export default new Config();
