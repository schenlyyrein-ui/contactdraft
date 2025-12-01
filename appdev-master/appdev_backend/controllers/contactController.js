// appdev_backend/controllers/contactController.js
const db = require("../database/db");

exports.createContactMessage = (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const sql =
    "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error("Error inserting contact message:", err);
      return res.status(500).json({ error: "Server error" });
    }
    return res.status(201).json({ message: "Message saved", id: result.insertId });
  });
};
