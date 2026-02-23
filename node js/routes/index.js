var express = require('express');
var router = express.Router();
var userController = require("../Controller/user");

// contact Api
router.post("/contactadd", userController.AddUser);



module.exports = router;
