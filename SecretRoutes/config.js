import { @Vigilant, @SwitchProperty } from "Vigilance";

@Vigilant("SecretRoutes", "Secret Routes")
class Config {
  @SwitchProperty({
    name: "Reminder To Sneak Click Chests",
    description: "Reminds you if you open a chest in dungeons without sneaking",
    category: "Dungeons",
    subcategory: "Sneak Click Chests"
  })
  sneakClickReminder = true;

  constructor() {
    this.initialize(this);
  }
}

export default new Config();
