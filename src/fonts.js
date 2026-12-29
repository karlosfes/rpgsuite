import regular from "./fonts/alegreya-latin-400-normal.woff2";
import bold from "./fonts/alegreya-latin-700-normal.woff2";
import title from "./fonts/special-elite-latin-400-normal.woff2";
import script from "./fonts/caveat-latin-600-normal.woff2";

// FontFace makes the bundled fonts available to the drawer's shadow root.
// Use private names to avoid changing text elsewhere in Lumiverse.
export function installFonts() {
  const faces = [];
  if (typeof FontFace !== "undefined" && document.fonts) {
    for (const [name, url, weight] of [
      ["TavernBody", regular, "400"],
      ["TavernBody", bold, "700"],
      ["TavernType", title, "400"],
      ["TavernHand", script, "600"],
    ]) {
      const face = new FontFace(name, "url(" + url + ")", {
        weight,
        display: "swap",
      });
      document.fonts.add(face);
      faces.push(face);
    }
  }
  return () => faces.forEach((f) => document.fonts.delete(f));
}
