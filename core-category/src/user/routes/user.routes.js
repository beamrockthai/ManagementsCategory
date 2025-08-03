const express = require("express");
const { CreateUser, GetAll } = require("./../controller/user.controller");

const router = express.Router();

router.post("/CreateUser", CreateUser);
router.get("/GetAllUsers", GetAll);

module.exports = router;
