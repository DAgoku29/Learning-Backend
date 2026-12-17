import fs from "node:fs/promises";

async function readMessage() {
    try{
        const data = await fs.readFile("message.txt", "utf-8");
        console.log(data);
    }
    catch(error){
        console.error("Error reading the file:", error.message);
    }
}

readMessage();