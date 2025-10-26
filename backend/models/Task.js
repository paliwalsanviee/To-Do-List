// const mongoose = require("mongoose");

// const todoSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true, trim: true },
//     completed: { type: Boolean, default: false },
//     priority: { type: String, enum: ["High", "Medium", "Low"], default: "Medium" },
//     dueDate: { type: Date, default: null },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Todo", todoSchema);

const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
      maxlength: [500, 'Task title cannot exceed 500 characters'],
    },
    completed: {
      type: Boolean,
      default: false,
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    pinned: {
      type: Boolean,
      default: false,
    },
    reminder: {
      type: Date,
      default: null,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
  }
);

// Create indexes for better query performance
taskSchema.index({ pinned: -1, order: 1 });
taskSchema.index({ completed: 1 });
taskSchema.index({ priority: 1 });

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;