import { readJson } from "./readJson.js";
import { writeJson } from "./writeJson.js";

export function addItem(item) {
  const data = readJson();
  data.push(item);
  writeJson(data);
}
