import { @Vigilant, @SwitchProperty, @SelectorProperty, @ColorProperty, @SliderProperty, Color } from "Vigilance";

const CATEGORIES = ["Waypoints", "Routes", "HUD", "Dungeons"];

@Vigilant("SecretRoutes", "Secret Routes", {
  getCategoryComparator: () => (a, b) => CATEGORIES.indexOf(a.name) - CATEGORIES.indexOf(b.name)
})
class Config {
  @SwitchProperty({
    name: "Secret Waypoints",
    description: "Draws a box on every secret in the room you are in",
    category: "Waypoints",
    subcategory: "Secret Waypoints"
  })
  secretWaypoints = true;

  @SwitchProperty({
    name: "Through Walls",
    description: "Waypoints and routes can be seen through walls",
    category: "Waypoints",
    subcategory: "Secret Waypoints"
  })
  throughWalls = true;

  @SwitchProperty({
    name: "Labels",
    description: "Shows the type of secret above each waypoint",
    category: "Waypoints",
    subcategory: "Secret Waypoints"
  })
  waypointLabels = false;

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

  @ColorProperty({
    name: "Chest Color",
    category: "Waypoints",
    subcategory: "Colors"
  })
  chestColor = Color.GREEN;

  @ColorProperty({
    name: "Item Color",
    category: "Waypoints",
    subcategory: "Colors"
  })
  itemColor = Color.BLUE;

  @ColorProperty({
    name: "Wither Essence Color",
    category: "Waypoints",
    subcategory: "Colors"
  })
  essenceColor = Color.MAGENTA;

  @ColorProperty({
    name: "Redstone Key Color",
    category: "Waypoints",
    subcategory: "Colors"
  })
  redstoneKeyColor = Color.RED;

  @ColorProperty({
    name: "Bat Color",
    category: "Waypoints",
    subcategory: "Colors"
  })
  batColor = Color.CYAN;

  @SelectorProperty({
    name: "Route Line",
    description: "Draws a line from you to the closest secret, or a route through every secret left in the room",
    category: "Routes",
    subcategory: "Secret Route",
    options: ["Off", "Next Secret", "Full Route"]
  })
  routeLine = 1;

  @ColorProperty({
    name: "Route Color",
    category: "Routes",
    subcategory: "Secret Route"
  })
  routeColor = Color.WHITE;

  @SwitchProperty({
    name: "Custom Routes",
    description: "Draws routes you recorded with /secretroutes route, instead of the automatic one",
    category: "Routes",
    subcategory: "Custom Routes"
  })
  customRoutes = true;

  @ColorProperty({
    name: "Custom Route Color",
    category: "Routes",
    subcategory: "Custom Routes"
  })
  customRouteColor = Color.ORANGE;

  @SwitchProperty({
    name: "Room HUD",
    description: "Shows the room you are in and how many of its secrets you have found",
    category: "HUD",
    subcategory: "Room HUD"
  })
  roomHud = true;

  @SliderProperty({
    name: "HUD X",
    category: "HUD",
    subcategory: "Room HUD",
    min: 0,
    max: 1000
  })
  hudX = 10;

  @SliderProperty({
    name: "HUD Y",
    category: "HUD",
    subcategory: "Room HUD",
    min: 0,
    max: 600
  })
  hudY = 10;

  @SliderProperty({
    name: "HUD Scale",
    description: "In percent",
    category: "HUD",
    subcategory: "Room HUD",
    min: 50,
    max: 300
  })
  hudScale = 100;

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

  @SwitchProperty({
    name: "Room Done Alert",
    description: "Tells you and plays a sound once you have found every secret in a room",
    category: "Dungeons",
    subcategory: "Room Done"
  })
  roomDoneAlert = true;

  constructor() {
    this.initialize(this);

    this.addDependency("Sneak Click Chests Notification", "Reminder To Sneak Click Chests");
    ["Through Walls", "Labels", "Chests", "Items", "Wither Essence And Redstone Keys", "Bats"]
      .forEach((name) => this.addDependency(name, "Secret Waypoints"));
    this.addDependency("Custom Route Color", "Custom Routes");
    ["HUD X", "HUD Y", "HUD Scale"].forEach((name) => this.addDependency(name, "Room HUD"));
  }
}

export default new Config();
