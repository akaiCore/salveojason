import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "database", "data.json");

export function readJson() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}
