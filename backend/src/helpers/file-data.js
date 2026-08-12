import { readFile, writeFile } from "fs/promises";
import { join } from "path";

const filePath = join(process.cwd(), "src/data/bookings.json");

async function getData() {
  try {
    const data = await readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

async function setData(data) {
  await writeFile(filePath, JSON.stringify(data, null, 2));
}

export { getData, setData };
