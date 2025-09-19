import express from "express";

const router = express.Router();

router.get("/send", (req, res) => {
  res.send("Send Message Route");
});

router.post("/messages", (req, res) => {
  res.send("Create Message Route");
});

export default router;
