import type { Task, PriorityLevel, SortOption } from '../types/todo';

/**
 * Smart Mix Sorting Algorithm
 * 
 * Computes an Urgency Score for tasks by combining:
 * 1. Priority Weight (Urgent: 100, High: 75, Medium: 50, Low: 25)
 * 2. Deadline Urgency (Overdue / Immediate < 2h: +150pts, < 24h: +80pts, < 3d: +45pts)
 * 3. Completion Penalization (Completed tasks drop to score 0)
 * 
 * @param task Task item to evaluate
 * @returns Numerical score (higher means higher priority to display at top)
 */
export function calculateUrgencyScore(task: Task): number {
  if (task.isCompleted) return -1000; // Completed tasks sink to bottom

  let score = 0;

  // 1. Priority Scoring
  const priorityWeights: Record<PriorityLevel, number> = {
    urgent: 100,
    high: 75,
    medium: 50,
    low: 25,
  };
  score += priorityWeights[task.priority] || 25;

  // 2. Deadline Proximity Scoring
  const now = new Date().getTime();
  const deadlineTime = new Date(task.deadline).getTime();
  const hoursUntilDeadline = (deadlineTime - now) / (1000 * 60 * 60);

  if (hoursUntilDeadline < 0) {
    // Overdue tasks! Maximum alert weight
    score += 150;
  } else if (hoursUntilDeadline <= 2) {
    // Due within 2 hours
    score += 120;
  } else if (hoursUntilDeadline <= 24) {
    // Due today / within 24 hours
    score += 80;
  } else if (hoursUntilDeadline <= 72) {
    // Due within 3 days
    score += 45;
  } else if (hoursUntilDeadline <= 168) {
    // Due within 7 days
    score += 20;
  } else {
    score += 5;
  }

  // 3. Recency & Scheduled Time Factor (newer scheduled tasks get minor tie-breaker boost)
  const scheduledTime = new Date(task.dateTime).getTime();
  const timeDifferenceHours = Math.abs(scheduledTime - now) / (1000 * 60 * 60);
  if (timeDifferenceHours <= 12) {
    score += 15;
  }

  return score;
}

/**
 * Sorts array of tasks based on selected sorting strategy
 * 
 * @param tasks List of tasks
 * @param sortBy Sorting algorithm strategy
 * @returns Sorted array of tasks
 */
export function sortTasks(tasks: Task[], sortBy: SortOption): Task[] {
  const tasksCopy = [...tasks];

  switch (sortBy) {
    case 'smart':
      return tasksCopy.sort((a, b) => {
        const scoreA = calculateUrgencyScore(a);
        const scoreB = calculateUrgencyScore(b);
        a.urgencyScore = scoreA;
        b.urgencyScore = scoreB;
        return scoreB - scoreA; // Descending score
      });

    case 'deadline':
      return tasksCopy.sort((a, b) => {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      });

    case 'priority':
      const pWeights: Record<PriorityLevel, number> = { urgent: 4, high: 3, medium: 2, low: 1 };
      return tasksCopy.sort((a, b) => pWeights[b.priority] - pWeights[a.priority]);

    case 'dateTime':
      return tasksCopy.sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());

    case 'created':
    default:
      return tasksCopy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
}
