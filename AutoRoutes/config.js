import { @Vigilant, @SwitchProperty } from "Vigilance";

const CATEGORIES = ["Edit Mode"];

@Vigilant("AutoRoutes", "AutoRoutes", {
  getCategoryComparator: () => (a, b) => CATEGORIES.indexOf(a.name) - CATEGORIES.indexOf(b.name)
})
class Config {
  @SwitchProperty({
    name: "Show Edits",
    description: "Outlines the blocks you changed in edit mode while it is on",
    category: "Edit Mode",
    subcategory: "Edit Mode"
  })
  showEdits = true;

  constructor() {
    this.initialize(this);
  }
}

export default new Config();
