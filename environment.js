import "dotenv/config";

const port = process.env.PORT;
const appName = process.env.APP_NAME;

console.log(`Application Name: ${appName}`);
console.log(`Server is running on port: ${port}`);