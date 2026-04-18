const express = require("express");
const routes = express.Router();
const login = require("../controllers/login.controller");
const register = require("../controllers/register.controller")

routes.post("/login", login);
routes.post("/register", register);

module.exports = routes;