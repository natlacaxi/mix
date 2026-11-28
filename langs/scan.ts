import { readdirSync } from "fs";
console.log(JSON.stringify(readdirSync("music").sort()));
