const { copyFileSync, mkdirSync } = require("node:fs");
const { join } = require("node:path");

const root = join(__dirname, "..");
const animePackage = join(root, "node_modules", "animejs");
const vendor = join(root, "vendor");

mkdirSync(vendor, { recursive: true });
copyFileSync(join(animePackage, "dist", "bundles", "anime.umd.min.js"), join(vendor, "anime.umd.min.js"));
copyFileSync(join(animePackage, "LICENSE.md"), join(vendor, "anime-LICENSE.md"));
