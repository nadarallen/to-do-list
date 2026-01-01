import { isSameDay, parseISO, compareAsc, startOfWeek, addDays, format, isAfter } from 'date-fns';
import { Task, PRIORITY_ORDER } from '../types/task';

/**
 * Sorts tasks by:
 * 1. Completion status (incomplete first)
 * 2. Deadline (earlier first)
 * 3. Priority (high to low)
 */
export const sortTasksByPriorityAndDeadline = (tasks: Task[]): Task[] => {
    return [...tasks].sort((a, b) => {
        // 1. Completion Status
        if (a.isCompleted !== b.isCompleted) {
            return a.isCompleted ? 1 : -1;
        }

        // 2. Deadline (if available)
        const dateA = parseISO(a.deadline);
        const dateB = parseISO(b.deadline);
        const dateComparison = compareAsc(dateA, dateB);

        if (dateComparison !== 0) return dateComparison;

        // 3. Priority
        return PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority];
    });
};

/**
 * Returns tasks strictly for a specific date (ignoring time).
 */
export const getTasksForDate = (tasks: Task[], date: Date): Task[] => {
    return tasks.filter(task => isSameDay(parseISO(task.date), date));
};

/**
 * Returns tasks for a week starting from the given date.
 * Returns a map of date string (YYYY-MM-DD) -> Task[]
 */
export const getTasksForWeek = (tasks: Task[], startDate: Date): Record<string, Task[]> => {
    const weekStart = startOfWeek(startDate, { weekStartsOn: 1 }); // Monday start
    const weekMap: Record<string, Task[]> = {};

    for (let i = 0; i < 7; i++) {
        const day = addDays(weekStart, i);
        const dayString = format(day, 'yyyy-MM-dd');
        weekMap[dayString] = getTasksForDate(tasks, day);
    }

    return weekMap;
};

/**
 * Completion stats for summary views
 */
export const getCompletionStats = (tasks: Task[]) => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.isCompleted).length;
    return {
        total,
        completed,
        percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
    };
};

/**
 * Groups tasks by Overdue, Today, Upcoming (useful for some views)
 */
export const groupTasksByTiming = (tasks: Task[]) => {
    const today = new Date();
    const sorted = sortTasksByPriorityAndDeadline(tasks);

    return {
        overdue: sorted.filter(t => !t.isCompleted && isAfter(today, parseISO(t.deadline)) && !isSameDay(parseISO(t.deadline), today)),
        today: sorted.filter(t => isSameDay(parseISO(t.deadline), today)),
        upcoming: sorted.filter(t => isAfter(parseISO(t.deadline), today)),
    };
};
