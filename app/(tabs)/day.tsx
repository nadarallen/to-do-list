import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, LAYOUT, TYPOGRAPHY } from '@/src/styles/theme';
import { useTasks } from '@/src/context/TaskContext';
import { getTasksForDate, sortTasksByPriorityAndDeadline } from '@/src/utils/taskLogic';
import TaskItem from '@/src/components/TaskItem';
import EmptyState from '@/src/components/EmptyState';
import TaskInputModal from '@/src/components/TaskInputModal';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import { Plus } from 'lucide-react-native';

export default function DayScreen() {
    const { tasks, toggleTaskCompletion, addTask } = useTasks();
    const insets = useSafeAreaInsets();
    const [isModalVisible, setModalVisible] = useState(false);

    const today = useMemo(() => new Date(), []);

    // Filter for today
    const todaysTasks = useMemo(() => {
        const dailyTasks = getTasksForDate(tasks, today);
        return sortTasksByPriorityAndDeadline(dailyTasks);
    }, [tasks, today]);

    // Handle render item to prevent recreation
    // eslint-disable-next-line react/display-name
    const renderItem = useMemo(() => ({ item }: any) => (
        <TaskItem
            task={item}
            onToggle={async (id) => await toggleTaskCompletion(id)}
            onLongPress={(id) => console.log('Edit', id)}
        />
    ), [toggleTaskCompletion]);

    return (
        <View style={[LAYOUT.container, { paddingTop: insets.top }]}>
            <View style={styles.header}>
                <Text style={TYPOGRAPHY.h1}>Today</Text>
                <Text style={TYPOGRAPHY.caption}>{format(today, 'EEEE, MMM d')}</Text>
            </View>

            <FlatList
                data={todaysTasks}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={<EmptyState message="No tasks yet. Tap + to add one." />}
                initialNumToRender={15}
                windowSize={5}
            />

            {/* Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => setModalVisible(true)}
            >
                <Plus size={32} color={COLORS.background} />
            </TouchableOpacity>

            <TaskInputModal
                isVisible={isModalVisible}
                onClose={() => setModalVisible(false)}
                onSubmit={async (title, date, deadline, priority) => {
                    await addTask(title, date, deadline, priority);
                }}
                initialDate={today}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: COLORS.border,
    },
    listContent: {
        paddingBottom: 100, // Space for FAB/Tab bar
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.textPrimary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.30,
        shadowRadius: 4.65,
        elevation: 8,
    }
});
