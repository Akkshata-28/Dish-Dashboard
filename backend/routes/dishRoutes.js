const express = require("express");
const router = express.Router();
const db = require("../db");


//Fetch all dishes
router.get("/", (req, res) => {
  const sql = "SELECT * FROM tbl_dishes";

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


// Toggle isPublished
router.patch("/:dishId/toggle", (req, res) => {
  const { dishId } = req.params;

  // Toggle query
  const sql = `
    UPDATE tbl_dishes
    SET isPublished = NOT isPublished
    WHERE dishId = ?
  `;

  db.query(sql, [dishId], (err) => {
    if (err) return res.status(500).json(err);

    // Return updated dish
    db.query(
      "SELECT * FROM tbl_dishes WHERE dishId = ?",
      [dishId],
      (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result[0]);
      }
    );
  });
});

module.exports = router;
