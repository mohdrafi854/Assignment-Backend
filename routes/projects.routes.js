const express = require("express");
const router = express.Router();
const Project = require("../models/Project.model");

router.get("/", async (req, res) => {
  try {
    const project = await Project.find();
    return res.status(200).json(project);
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong" });
  }
});

router.post("/", async(req, res) => {
    try {
        const project = new Project(req.body)
        await project.save()
        return res.status(200).json({message:"Project created successfully", project})
    } catch (error) {
        return res.status(500).json({error:"Something went wrong"})
    }
})

router.put("/:id", async(req, res) => {
    try {
        const projectUpdate = await Project.findByIdAndUpdate(req.params.id, req.body, {new:true})
        return res.status(200).json(projectUpdate)
    } catch (error) {
        return res.status(500).json({error:"Something went wrong"})
    }
})


router.delete("/:id", async(req, res) => {
    try {
        const projectDelete = await Project.findByIdAndDelete(req.params.id);
        if(!projectDelete){
            return res.status(404).json({error:"Project not found"})
        }
        return res.status(200).json({message:"Project deleted successfully"})
    } catch (error) {
        
    }
})

module.exports = router