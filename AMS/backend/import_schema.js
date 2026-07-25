const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const sqlFile = path.resolve(__dirname, "..", "database", "ams_schema.sql");

if (!fs.existsSync(sqlFile)) {
  console.error("Schema file not found at", sqlFile);
  process.exit(1);
}

const sql = fs.readFileSync(sqlFile, "utf8");

const connection = mysql.createConnection({
  host: "127.0.0.1",
  port: 3306,
  user: "root",
  password: "",
  multipleStatements: true,
});

connection.connect((err) => {
  if (err) {
    console.error("Error connecting to MySQL:", err);
    process.exit(1);
  }

  console.log("Connected to MySQL, recreating database `ams`...");

  connection.query("DROP DATABASE IF EXISTS ams", (err) => {
    if (err) {
      console.error("Error dropping database:", err);
      connection.end();
      process.exit(1);
    }

    connection.query(
      "CREATE DATABASE ams CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci",
      (err) => {
        if (err) {
          console.error("Error creating database:", err);
          connection.end();
          process.exit(1);
        }

        connection.query("USE ams", (err) => {
          if (err) {
            console.error("Error selecting database:", err);
            connection.end();
            process.exit(1);
          }

          console.log("Importing schema from", sqlFile);

          connection.query(sql, (err) => {
            if (err) {
              console.error("Error importing schema:", err);
              connection.end();
              process.exit(1);
            }

            console.log("Schema imported successfully.");
            connection.end();
          });
        });
      },
    );
  });
});
