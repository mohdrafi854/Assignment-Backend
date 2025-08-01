const express = require("express");
const router = express.Router();
const Engineer = require("../models/Engineer.model");

router.get("/", async (req, res) => {
  try {
    const allEng = await Engineer.find();
    return res.status(200).json(allEng);
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const eng = await Engineer.findById(req.params.id);
    if (!eng) {
      return res.status(404).json({ error: "Engineer not found" });
    }
    return res.status(200).json(eng);
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong" });
  }
});

router.post("/", async (req, res) => {
  try {
    const eng = new Engineer(req.body);
    await eng.save();
    return res.status(201).json({ message: "Engineer created successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const engUpdate = await Engineer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    return res.status(200).json(engUpdate);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleteEng = await Engineer.findByIdAndDelete(req.params.id);
    if (!deleteEng) {
      return res.status(404).json({ error: "Engineer not found." });
    }
    return res.status(200).json({ message: "Engineer deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
