const express = require("express");
const router = express.Router();
const Assignment = require("../models/Assignment.model");
const Engineer = require("../models/Engineer.model");

router.get("/", async (req, res) => {
  try {
    const assignments = await Assignment.find().populate("engineer project");
    return res
      .status(200)
      .json({ message: "All assignment found", assignments });
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { engineer, project, allocation, assignedAt } = req.body;

    const eng = await Engineer.findById(engineer);
     eng.currentUtilization = (eng.currentUtilization || 0) + Number(allocation);
    await eng.save();

    const assignment = new Assignment({ engineer, project, allocation, assignedAt: assignedAt || new Date() });
    await assignment.save();
    return res.status(200).json(assignment);
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong" });
  }
});



module.exports = router;
