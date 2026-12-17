import fs from "node:fs/promises";

export async function getUsers() {
    try {
        const data = await fs.readFile("users.json", "utf-8")
        return JSON.parse(data);
    }
    catch (error) {
        console.error("Error reading users file:", error.message);
        return [];
    }
}