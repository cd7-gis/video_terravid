import { loadFont } from "@remotion/fonts";
import { registerRoot, staticFile } from "remotion";
import { RemotionRoot } from "./Root";

void loadFont({
  family: "Inter",
  url: staticFile("fonts/Inter-Variable.ttf"),
  weight: "100 900",
  display: "block",
}).then(() => registerRoot(RemotionRoot));
