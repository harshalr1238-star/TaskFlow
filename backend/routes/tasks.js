const express = require("express");
const Task = require("../models/Task");
const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    res.json(await Task.find().sort({ createdAt: -1 }));
  } catch (err) { next(err); }
});

router.post("/", async (req, res, next) => {
  try {
    const title = (req.body.title || "").trim();
    if (!title) return res.status(400).json({ message: "Task title is required." });
    const task = await Task.create({ title, description: req.body.description || "" });
    res.status(201).json(task);
  } catch (err) { next(err); }
});

router.put("/:id", async (req, res, next) => {
  try {
    const updates = {};
    if (typeof req.body.title === "string") {
      updates.title = req.body.title.trim();
      if (!updates.title) return res.status(400).json({ message: "Title cannot be empty." });
    }
    if (typeof req.body.description === "string") updates.description = req.body.description;
    if (typeof req.body.completed === "boolean") updates.completed = req.body.completed;
    const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json(task);
  } catch (err) { next(err); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ message: "Task deleted." });
  } catch (err) { next(err); }
});

module.exports = router;
