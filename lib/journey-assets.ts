import fs from "node:fs";
import path from "node:path";

const ids = ["flower", "hive", "comb", "harvest", "pack"];

/** عکس‌های موجود در public/journey را پیدا می‌کند؛ هر فایلی که اضافه شود بدون تغییر کد استفاده می‌شود. */
export function journeyAssets() {
  const dir = path.join(process.cwd(), "public/journey");
  const has = (f: string) => fs.existsSync(path.join(dir, f));
  const photos: Record<string, string> = {};
  for (const id of ids) if (has(`${id}.jpg`)) photos[id] = `/journey/${id}.jpg`;
  return { photos };
}
