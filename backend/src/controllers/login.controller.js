const pool = require("../congif/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {
  try {
    console.log(req.body);
    const { email, password } = req.body;

    const user = await pool.query("SELECT * FROM users WHERE email=$1", [
      email,
    ]);

    if (user.rows.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const valid = await bcrypt.compare(password, user.rows[0].password);

    if (!valid) {
      return res.status(422).json({
        message: "Unauthorized",
      });
    }

    const token = await jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRATE,
      {
        expiresIn: "1d",
      },
    );

    res.json({
      token,
      user: {
        id: user.rows[0].id,
        role: user.rows[0].roles,
        name: user.rows[0].name,
      },
      message: "Logged in successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = login;
