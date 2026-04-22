import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "database", "data.json");

export function writeJson(data) {
  const jsonString = JSON.stringify(data, null, 2);
  fs.writeFileSync(filePath, jsonString);
}
