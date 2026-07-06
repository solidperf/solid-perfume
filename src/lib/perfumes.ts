import fs from "fs";
import path from "path";

export interface Perfume {
  id: string;
  code: string;
  inspiredBy: string;
  image: string;
}

const CATALOG: Omit<Perfume, "image">[] = [
  { id: "oron", code: "ORON", inspiredBy: "Lacoste Blanc" },
  { id: "smit", code: "SMIT", inspiredBy: "Dolce & Gabbana K" },
  { id: "qash", code: "QASH", inspiredBy: "Yves Saint Laurent" },
  { id: "lito", code: "LITO", inspiredBy: "Dior Sauvage" },
  { id: "yuto", code: "YUTO", inspiredBy: "Allure Homme Sport" },
  { id: "tgsa", code: "TGSA", inspiredBy: "Tobacco Vanille" },
  { id: "pure", code: "PURE", inspiredBy: "Bleu de Chanel" },
  { id: "uger", code: "UGER", inspiredBy: "Black Afgano" },
];

function findPhotoFile(code: string, files: string[]): string | null {
  const codeLower = code.toLowerCase();

  const match = files.find((file) => {
    const base = path.basename(file, path.extname(file)).toLowerCase();
    return base.startsWith(codeLower);
  });

  return match ?? null;
}

export function getPerfumes(): Perfume[] {
  const photoDir = path.join(process.cwd(), "photo");
  const files = fs.existsSync(photoDir)
    ? fs
        .readdirSync(photoDir)
        .filter((file) => /\.(jpg|jpeg|png|webp|avif|svg)$/i.test(file))
    : [];

  return CATALOG.map((item) => {
    const file = findPhotoFile(item.code, files);
    const image = file ? `/photo/${encodeURIComponent(file)}` : "";

    return { ...item, image };
  }).filter((item) => item.image);
}
