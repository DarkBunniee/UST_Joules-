const fs = require("fs");
const { execSync } = require("child_process");

const dbPath = "./db/data.db";
if (fs.existsSync(dbPath)) {
  console.log(`Removing existing DB at ${dbPath}`);
  fs.unlinkSync(dbPath);
}

console.log(
  "Deploying CDS model and loading CSV seed data into sqlite:db/data.db..."
);
execSync("npx cds deploy --to sqlite:db/data.db", { stdio: "inherit" });
console.log(
  "Database deploy completed. You can now run `npm run dev:hybrid` or `npm start`."
);
