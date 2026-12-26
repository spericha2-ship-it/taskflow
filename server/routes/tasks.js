const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/Task');

const router = express.Router();

const validStatuses = [
  'Pending',
  'In Progress',
  'Completed',
];

function validateTask(body, isUpdate = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Invalid request body';
  }

  if (!isUpdate || body.title !== undefined) {
    if (
      typeof body.title !== 'string' ||
      !body.title.trim()
    ) {
      return 'Task title is required';
    }

    if (body.title.trim().length > 100) {
      return 'Title cannot exceed 100 characters';
    }
  }

  if (body.description !== undefined) {
    if (typeof body.description !== 'string') {
      return 'Description must be text';
    }

    if (body.description.trim().length > 1000) {
      return 'Description cannot exceed 1000 characters';
    }
  }

  if (
    body.status !== undefined &&
    !validStatuses.includes(body.status)
  ) {
    return 'Invalid task status';
  }

  return null;
}

function handleError(res, error) {
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      message: error.message,
    });
  }

  console.error(error.message);

  return res.status(500).json({
    message: 'Internal server error',
  });
}

// GET: Retrieve all tasks
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find().sort({
      createdAt: -1,
    });

    res.status(200).json(tasks);
  } catch (error) {
    handleError(res, error);
  }
});

// POST: Create a task
router.post('/', async (req, res) => {
  try {
    const validationError = validateTask(req.body);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    const task = await Task.create({
      title: req.body.title.trim(),
      description: req.body.description?.trim() || '',
      status: req.body.status || 'Pending',
    });

    res.status(201).json(task);
  } catch (error) {
    handleError(res, error);
  }
});

// PUT: Update a task
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid task ID',
      });
    }

    const validationError = validateTask(req.body, true);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    const updates = {};

    if (req.body.title !== undefined) {
      updates.title = req.body.title.trim();
    }

    if (req.body.description !== undefined) {
      updates.description = req.body.description.trim();
    }

    if (req.body.status !== undefined) {
      updates.status = req.body.status;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: 'No valid fields to update',
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      {
        returnDocument: 'after',
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
      });
    }

    res.status(200).json(task);
  } catch (error) {
    handleError(res, error);
  }
});

// DELETE: Delete a task
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid task ID',
      });
    }

    const task = await Task.findByIdAndDelete(
      req.params.id
    );

    if (!task) {
      return res.status(404).json({
        message: 'Task not found',
      });
    }

    res.status(200).json({
      message: 'Task deleted successfully',
    });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;