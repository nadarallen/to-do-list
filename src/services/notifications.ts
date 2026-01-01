import * as Notifications from 'expo-notifications';
import { Task, NOTIFICATION_CONSTANTS } from '../types/task';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});

export const TaskNotifications = {
    // ... (requestPermissions remains same)

    requestPermissions: async () => {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;
        if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }
        return finalStatus === 'granted';
    },

    /**
     * Schedule a notification for a task
     */
    scheduleNotification: async (task: Task): Promise<string | undefined> => {
        if (!task.deadline) return;

        const deadlineDate = new Date(task.deadline);
        const now = new Date();

        if (deadlineDate <= now) return; // Don't schedule past events via notif

        try {
            const notifId = await Notifications.scheduleNotificationAsync({
                content: {
                    title: 'Task Reminder',
                    body: task.title,
                    data: { taskId: task.id },
                    categoryIdentifier: NOTIFICATION_CONSTANTS.CHANNEL_ID,
                },
                trigger: {
                    type: Notifications.SchedulableTriggerInputTypes.DATE,
                    date: deadlineDate,
                },
            });
            return notifId;
        } catch (e) {
            console.error('Failed to schedule notification', e);
            return undefined;
        }
    },

    /**
     * Cancel a specific notification
     */
    cancelNotification: async (notificationId?: string) => {
        if (!notificationId) return;
        try {
            await Notifications.cancelScheduledNotificationAsync(notificationId);
        } catch (e) {
            console.error('Failed to cancel notification', e);
        }
    },

    /**
     * Cancel all notifications (useful for clearing)
     */
    cancelAll: async () => {
        await Notifications.cancelAllScheduledNotificationsAsync();
    }
};
