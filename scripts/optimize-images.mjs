// Genera las imágenes publicadas en public/images/proactrip a partir de los originales
// de assets/originales/proactrip, que no se modifican.
// Uso: npm run images
// Usa sharp, que ya instala Next.js como dependencia propia: no se añade a package.json.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "assets/originales/proactrip");
const target = path.join(root, "public/images/proactrip");
const thumbs = path.join(target, "miniaturas");

const SCREENSHOTS = ["home.jpg", "hoteles.jpg", "vuelos.png", "detalle-vuelo.png", "login.jpg"];
const SCREENSHOT_WIDTH = 1600;
const THUMB_WIDTH = 480;
const LOGO = { file: "logoMostrar.png", output: "logo.webp", height: 128 };

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;
const webpName = (file) => file.replace(/\.(jpe?g|png)$/i, ".webp");

fs.mkdirSync(thumbs, { recursive: true });

for (const file of SCREENSHOTS) {
  const input = path.join(source, file);
  const main = await sharp(input)
    .resize({ width: SCREENSHOT_WIDTH, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(target, webpName(file)));
  const thumb = await sharp(input)
    .resize({ width: THUMB_WIDTH })
    .webp({ quality: 75 })
    .toFile(path.join(thumbs, webpName(file)));
  console.log(
    `${file} (${kb(fs.statSync(input).size)}) -> ${webpName(file)} ${main.width}x${main.height} ${kb(main.size)}`,
    `| miniatura ${thumb.width}x${thumb.height} ${kb(thumb.size)}`,
  );
}

const logoInput = path.join(source, LOGO.file);
const logo = await sharp(logoInput)
  .resize({ height: LOGO.height })
  .webp({ quality: 90 })
  .toFile(path.join(target, LOGO.output));
console.log(`${LOGO.file} (${kb(fs.statSync(logoInput).size)}) -> ${LOGO.output} ${logo.width}x${logo.height} ${kb(logo.size)}`);
console.log("Si cambian las dimensiones, actualiza width y height en src/content/projects.ts.");
