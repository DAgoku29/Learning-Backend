import { getUsers } from "./user.js";

async function main() {
    const user = await getUsers();
    console.log("All Users");

    user.forEach((user)=>{
        console.log(user.name, "-", user.role);
    });
}

main();