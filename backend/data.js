const fs = require("fs");
const mysql = require("mysql2");

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Admin@123",
  database: "db_dishes"
});

// Read JSON file
const dishes = JSON.parse(
  fs.readFileSync("dish-assignment.json", "utf8")
);

// Insert query
const sql =
  "INSERT INTO tbl_dishes (dishId, dishName, imageUrl, isPublished) VALUES ?";

// Convert JSON to array format
const values = dishes.map(dish => [
  dish.dishId,
  dish.dishName,
  dish.imageUrl,
  dish.isPublished
]);

db.query(sql, [values], (err, result) => {
  if (err) {
    console.error("Error inserting data:", err);
  } else {
    console.log("Data inserted successfully");
  }
  db.end();
});
