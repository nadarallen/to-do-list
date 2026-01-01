import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, SectionList, StyleSheet, FlatList } from 'react-native';
import { COLORS, LAYOUT, TYPOGRAPHY, SPACING } from '@/src/styles/theme';
import { useTasks } from '@/src/context/TaskContext';
import { getTasksForWeek, sortTasksByPriorityAndDeadline } from '@/src/utils/taskLogic';
import { startOfWeek, addDays, format, isSameDay } from 'date-fns';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TaskItem from '@/src/components/TaskItem';
import { PRIORITY_COLORS } from '@/src/types/task';

export default function WeekScreen() {
    const { tasks, toggleTaskCompletion } = useTasks();
    const insets = useSafeAreaInsets();
    const today = useMemo(() => new Date(), []);

    // Group tasks by day for the current week
    const weekData = useMemo(() => {
        const start = startOfWeek(today, { weekStartsOn: 1 });
        const grouped = getTasksForWeek(tasks, start); // Returns Record<dateStr, Task[]>

        const sections = [];
        for (let i = 0; i < 7; i++) {
            const date = addDays(start, i);
            const dateStr = format(date, 'yyyy-MM-dd');
            const dailyTasks = grouped[dateStr] || [];

            if (dailyTasks.length > 0) {
                sections.push({
                    title: date,
                    data: sortTasksByPriorityAndDeadline(dailyTasks)
                });
            } else {
                // Optional: Include empty days? For minimalism, maybe strict list is better, 
                // but user asked for "7 days horizontally" OR "list". 
                // Let's do a hybrid: Horizontal strip + Selected Day List? 
                // User prompt: "displays seven days horizontally... Tapping a day should navigate to ... Day View"
                // Wait, request was "Tapping a day should navigate to its Day View". 
                // So WeekView is a navigator? Or a summary?
                // "displays seven days horizontally, showing task counts and priority indicators per day"
            }
        }
        return sections;
    }, [tasks, today]);

    // Implementation of the "Horizontal Strip" Requirement
    const weekDays = useMemo(() => {
        const start = startOfWeek(today, { weekStartsOn: 1 });
        const days = [];
        for (let i = 0; i < 7; i++) {
            const date = addDays(start, i);
            const dateStr = format(date, 'yyyy-MM-dd');
            // Calc stats
            const dailyTasks = getTasksForWeek(tasks, start)[dateStr] || [];
            const highPri = dailyTasks.some(t => t.priority === 'high' && !t.isCompleted);
            const medPri = dailyTasks.some(t => t.priority === 'medium' && !t.isCompleted);

            days.push({
                date,
                count: dailyTasks.filter(t => !t.isCompleted).length,
                hasHigh: highPri,
                hasMed: medPri
            });
        }
        return days;
    }, [tasks, today]);

    return (
        <View style={[LAYOUT.container, { paddingTop: insets.top }]}>
            <View style={styles.header}>
                <Text style={TYPOGRAPHY.h1}>This Week</Text>
            </View>

            {/* Horizontal Week Strip */}
            <View style={styles.stripContainer}>
                {weekDays.map((day, index) => {
                    const isToday = isSameDay(day.date, today);
                    return (
                        <View key={index} style={[styles.dayColumn, isToday && styles.todayColumn]}>
                            <Text style={[styles.dayText, isToday && styles.todayText]}>
                                {format(day.date, 'EEE')}
                            </Text>
                            <Text style={[styles.dateText, isToday && styles.todayText]}>
                                {format(day.date, 'd')}
                            </Text>

                            {/* Dots */}
                            <View style={styles.dotContainer}>
                                {day.hasHigh && <View style={[styles.dot, { backgroundColor: PRIORITY_COLORS.high }]} />}
                                {day.hasMed && <View style={[styles.dot, { backgroundColor: PRIORITY_COLORS.medium }]} />}
                                {!day.hasHigh && !day.hasMed && day.count > 0 && (
                                    <View style={[styles.dot, { backgroundColor: PRIORITY_COLORS.low }]} />
                                )}
                            </View>
                        </View>
                    );
                })}
            </View>

            {/* Week Summary List */}
            <FlatList
                data={weekData}
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.sectionContainer}>
                        <Text style={styles.sectionHeader}>{format(item.title, 'EEEE, MMM d')}</Text>
                        {item.data.map(task => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onToggle={toggleTaskCompletion}
                                onLongPress={() => { }}
                            />
                        ))}
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    stripContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: SPACING.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: COLORS.border,
        marginBottom: SPACING.md,
    },
    dayColumn: {
        alignItems: 'center',
        padding: 8,
        borderRadius: 8,
    },
    todayColumn: {
        backgroundColor: COLORS.textPrimary,
    },
    dayText: {
        ...TYPOGRAPHY.caption,
        textTransform: 'uppercase',
        fontSize: 10,
    },
    dateText: {
        ...TYPOGRAPHY.h2,
        fontSize: 18,
    },
    todayText: {
        color: COLORS.background,
    },
    dotContainer: {
        flexDirection: 'row',
        gap: 2,
        marginTop: 4,
        height: 6,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    listContent: {
        paddingHorizontal: SPACING.md,
        paddingBottom: 100
    },
    sectionContainer: {
        marginBottom: SPACING.lg,
    },
    sectionHeader: {
        ...TYPOGRAPHY.body,
        fontWeight: '600',
        color: COLORS.textSecondary,
        marginBottom: SPACING.xs,
    }
});
