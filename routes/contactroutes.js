const express = require("express");
const router = express.Router();
const { submitContact, getMessages } = require("../controllers/contactcontroller");

// Public route for submitting a message
router.post("/", submitContact);

// Optional admin route to view messages
router.get("/", getMessages);

module.exports = router;
