import { Response } from 'express';
import Task from '../models/Task';
import { AuthenticatedRequest } from '../middleware/auth';
import { calculateUrgencyScore } from '../../src/utils/smartSort';

/**
 * Get all tasks for authenticated user
 * GET /api/tasks
 */
export const getTasks = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { category, priority, status, sortBy } = req.query;

    const filter: any = { userId: req.userId };

    if (category && category !== 'All') {
      filter.category = category;
    }
    if (priority && priority !== 'All') {
      filter.priority = priority;
    }
    if (status === 'pending') {
      filter.isCompleted = false;
    } else if (status === 'completed') {
      filter.isCompleted = true;
    }

    let tasks = await Task.find(filter);

    // Formatted response items
    let formattedTasks = tasks.map(t => ({
      id: t._id.toString(),
      userId: t.userId.toString(),
      title: t.title,
      description: t.description,
      dateTime: t.dateTime.toISOString(),
      deadline: t.deadline.toISOString(),
      priority: t.priority,
      category: t.category,
      isCompleted: t.isCompleted,
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt ? t.updatedAt.toISOString() : undefined,
    }));

    // Apply Smart Sorting Algorithm if requested
    if (sortBy === 'smart') {
      formattedTasks = formattedTasks.sort((a, b) => {
        const scoreA = calculateUrgencyScore(a as any);
        const scoreB = calculateUrgencyScore(b as any);
        return scoreB - scoreA;
      });
    }

    res.status(200).json(formattedTasks);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

/**
 * Create a new task
 * POST /api/tasks
 */
export const createTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { title, description, dateTime, deadline, priority, category } = req.body;

    if (!title || !deadline) {
      res.status(400).json({ error: 'Title and deadline are required.' });
      return;
    }

    const newTask = await Task.create({
      userId: req.userId,
      title,
      description: description || '',
      dateTime: dateTime ? new Date(dateTime) : new Date(),
      deadline: new Date(deadline),
      priority: priority || 'medium',
      category: category || 'Personal',
      isCompleted: false,
    });

    res.status(201).json({
      id: newTask._id.toString(),
      userId: newTask.userId.toString(),
      title: newTask.title,
      description: newTask.description,
      dateTime: newTask.dateTime.toISOString(),
      deadline: newTask.deadline.toISOString(),
      priority: newTask.priority,
      category: newTask.category,
      isCompleted: newTask.isCompleted,
      createdAt: newTask.createdAt.toISOString(),
    });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

/**
 * Update an existing task
 * PUT /api/tasks/:id
 */
export const updateTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, description, dateTime, deadline, priority, category, isCompleted } = req.body;

    const task = await Task.findOne({ _id: id, userId: req.userId });
    if (!task) {
      res.status(404).json({ error: 'Task not found or unauthorized.' });
      return;
    }

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (dateTime !== undefined) task.dateTime = new Date(dateTime);
    if (deadline !== undefined) task.deadline = new Date(deadline);
    if (priority !== undefined) task.priority = priority;
    if (category !== undefined) task.category = category;
    if (isCompleted !== undefined) task.isCompleted = isCompleted;

    await task.save();

    res.status(200).json({
      id: task._id.toString(),
      userId: task.userId.toString(),
      title: task.title,
      description: task.description,
      dateTime: task.dateTime.toISOString(),
      deadline: task.deadline.toISOString(),
      priority: task.priority,
      category: task.category,
      isCompleted: task.isCompleted,
      createdAt: task.createdAt.toISOString(),
    });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

/**
 * Toggle task completion status
 * PATCH /api/tasks/:id/toggle
 */
export const toggleTaskStatus = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ _id: id, userId: req.userId });

    if (!task) {
      res.status(404).json({ error: 'Task not found or unauthorized.' });
      return;
    }

    task.isCompleted = !task.isCompleted;
    await task.save();

    res.status(200).json({
      id: task._id.toString(),
      isCompleted: task.isCompleted,
    });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

/**
 * Delete a task
 * DELETE /api/tasks/:id
 */
export const deleteTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, userId: req.userId });

    if (!task) {
      res.status(404).json({ error: 'Task not found or unauthorized.' });
      return;
    }

    res.status(200).json({ message: 'Task deleted successfully.', id });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
