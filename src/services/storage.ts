import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/task';

const STORAGE_KEY = '@todo_app_tasks';

export const TaskStorage = {
    /**
     * Loads all tasks from local storage.
     * Returns empty array if no data found or error occurs.
     */
    loadTasks: async (): Promise<Task[]> => {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
            if (jsonValue != null) {
                return JSON.parse(jsonValue);
            }
            return [];
        } catch (e) {
            console.error('Failed to load tasks', e);
            return [];
        }
    },

    /**
     * Saves the entire task list to local storage.
     */
    saveTasks: async (tasks: Task[]): Promise<void> => {
        try {
            const jsonValue = JSON.stringify(tasks);
            await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
        } catch (e) {
            console.error('Failed to save tasks', e);
        }
    },

    /**
     * Clears all data (useful for debugging or reset).
     */
    clearAll: async (): Promise<void> => {
        try {
            await AsyncStorage.removeItem(STORAGE_KEY);
        } catch (e) {
            console.error('Failed to clear tasks', e);
        }
    }
};
