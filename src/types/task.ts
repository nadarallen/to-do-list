export type Priority = 'high' | 'medium' | 'low';

export interface Task {
    id: string;
    title: string;
    date: string; // ISO 8601 date string (YYYY-MM-DD) for grouping
    deadline: string; // ISO 8601 full timestamp for notifications
    priority: Priority;
    isCompleted: boolean;
    notificationId?: string;
    createdAt: string; // ISO timestamp
    updatedAt: string; // ISO timestamp
}

export const PRIORITY_ORDER: Record<Priority, number> = {
    high: 3,
    medium: 2,
    low: 1,
};

export const PRIORITY_COLORS: Record<Priority, string> = {
    high: '#FF3B30', // Red
    medium: '#FF9500', // Orange
    low: '#34C759', // Green
};

export const NOTIFICATION_CONSTANTS = {
    CHANNEL_ID: 'task-reminders',
    CHANNEL_NAME: 'Task Reminders',
};
