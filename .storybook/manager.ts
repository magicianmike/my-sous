import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

// The logo leads back to the Design system, which says when to use each component here.
addons.setConfig({
  theme: create({ base: "light", brandTitle: "MySous: back to the Design system", brandUrl: "/design-system", brandTarget: "_self" }),
});
