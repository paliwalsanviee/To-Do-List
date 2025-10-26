// const express = require("express");
// const router = express.Router();
// const Todo = require("../models/Todo");

// // GET all todos
// router.get("/", async (req, res) => {
//   try {
//     const todos = await Todo.find().sort({ createdAt: -1 });
//     res.json(todos);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // POST create new todo
// router.post("/", async (req, res) => {
//   try {
//     const { title, priority, dueDate } = req.body;
//     const newTodo = new Todo({
//       title,
//       priority: priority || "Medium",
//       dueDate: dueDate || null,
//     });
//     const saved = await newTodo.save();
//     res.status(201).json(saved);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// // PUT update todo
// router.put("/:id", async (req, res) => {
//   try {
//     const updates = {
//       title: req.body.title,
//       completed: typeof req.body.completed === "boolean" ? req.body.completed : undefined,
//       priority: req.body.priority,
//       dueDate: typeof req.body.dueDate !== "undefined" ? (req.body.dueDate || null) : undefined,
//     };

//     // remove undefined fields
//     Object.keys(updates).forEach(k => updates[k] === undefined && delete updates[k]);

//     const updated = await Todo.findByIdAndUpdate(req.params.id, updates, { new: true });
//     if (!updated) return res.status(404).json({ message: "Todo not found" });
//     res.json(updated);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// // DELETE todo
// router.delete("/:id", async (req, res) => {
//   try {
//     const deleted = await Todo.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ message: "Todo not found" });
//     res.json({ message: "Todo deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  deleteCompletedTasks,
  reorderTasks,
} = require('../controllers/taskController');

// Task routes
router.route('/').get(getAllTasks).post(createTask);

router.route('/:id').get(getTaskById).put(updateTask).delete(deleteTask);

// Special routes (must be before /:id route to avoid conflicts)
router.delete('/completed/all', deleteCompletedTasks);
router.put('/reorder/bulk', reorderTasks);

module.exports = router;