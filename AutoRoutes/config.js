import { @Vigilant, @SwitchProperty, @ColorProperty, Color } from "Vigilance";

const CATEGORIES = ["Auto Routes", "Edit Mode"];

@Vigilant("AutoRoutes", "AutoRoutes", {
  getCategoryComparator: () => (a, b) => CATEGORIES.indexOf(a.name) - CATEGORIES.indexOf(b.name)
})
class Config {
  @SwitchProperty({
    name: "Auto Routes",
    description: "Does the action of a ring when you walk into it. Record rings with /ar add",
    category: "Auto Routes",
    subcategory: "Rings"
  })
  autoRoutes = true;

  @SwitchProperty({
    name: "Show Rings",
    description: "Draws the rings of the room you are in, with a line to where they aim",
    category: "Auto Routes",
    subcategory: "Rings"
  })
  showRings = true;

  @ColorProperty({
    name: "Ring Color",
    category: "Auto Routes",
    subcategory: "Rings"
  })
  ringColor = Color.MAGENTA;

  @SwitchProperty({
    name: "Show Edits",
    description: "Outlines the blocks you changed in edit mode while it is on",
    category: "Edit Mode",
    subcategory: "Edit Mode"
  })
  showEdits = true;

  constructor() {
    this.initialize(this);
    this.setCategoryDescription("Auto Routes", "AutoRoutes only works on dungeon simulator servers and turns itself off on Hypixel.");

    this.addDependency("Ring Color", "Show Rings");
  }
}

export default new Config();
