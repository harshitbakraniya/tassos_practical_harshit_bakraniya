const pool = require("../congif/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const hPassword = await bcrypt.hash(password, 10);

    const user = await pool.query(
      `INSERT INTO users (name, email, password, roles) 
      VALUES($1, $2, $3, $4)`,
      [name, email, hPassword, role],
    );

    res.status(201).json({
      message: "User Created Successfully",
      user: user.rows[0],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = register;
