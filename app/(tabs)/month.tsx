import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Dimensions, FlatList } from 'react-native';
import { COLORS, LAYOUT, TYPOGRAPHY, SPACING } from '@/src/styles/theme';
import { useTasks } from '@/src/context/TaskContext';
import { getTasksForDate } from '@/src/utils/taskLogic';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, startOfWeek, endOfWeek, isSameMonth, isSameDay } from 'date-fns';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PRIORITY_COLORS } from '@/src/types/task';

const SCREEN_WIDTH = Dimensions.get('window').width;
const COLUMN_COUNT = 7;
const CELL_WIDTH = (SCREEN_WIDTH - 32) / COLUMN_COUNT;

export default function MonthScreen() {
    const { tasks } = useTasks();
    const insets = useSafeAreaInsets();
    const today = useMemo(() => new Date(), []);

    const calendarDays = useMemo(() => {
        const monthStart = startOfMonth(today);
        const monthEnd = endOfMonth(today);
        const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
        const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

        return eachDayOfInterval({ start: startDate, end: endDate });
    }, [today]);

    const renderDay = ({ item: date }: { item: Date }) => {
        const dateTasks = getTasksForDate(tasks, date);
        const isCurrentMonth = isSameMonth(date, today);
        const isToday = isSameDay(date, today);

        const hasHigh = dateTasks.some(t => t.priority === 'high' && !t.isCompleted);
        const count = dateTasks.filter(t => !t.isCompleted).length;

        return (
            <View style={[styles.cell, !isCurrentMonth && styles.dimmedCell]}>
                <View style={[styles.dateCircle, isToday && styles.todayCircle]}>
                    <Text style={[styles.dateText, isToday && styles.todayText]}>
                        {format(date, 'd')}
                    </Text>
                </View>

                {/* Indicators */}
                <View style={styles.indicators}>
                    {hasHigh && <View style={[styles.dot, { backgroundColor: PRIORITY_COLORS.high }]} />}
                    {count > 0 && !hasHigh && <View style={[styles.dot, { backgroundColor: COLORS.textSecondary }]} />}
                </View>
            </View>
        );
    };

    return (
        <View style={[LAYOUT.container, { paddingTop: insets.top }]}>
            <View style={styles.header}>
                <Text style={TYPOGRAPHY.h1}>{format(today, 'MMMM yyyy')}</Text>
            </View>

            {/* Weekday Headers */}
            <View style={styles.weekdayRow}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                    <Text key={d} style={styles.weekdayText}>{d}</Text>
                ))}
            </View>

            <FlatList
                data={calendarDays}
                renderItem={renderDay}
                keyExtractor={item => item.toISOString()}
                numColumns={7}
                contentContainerStyle={styles.grid}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    weekdayRow: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    weekdayText: {
        width: CELL_WIDTH,
        textAlign: 'center',
        ...TYPOGRAPHY.caption,
        fontWeight: '600',
    },
    grid: {
        paddingHorizontal: 16,
    },
    cell: {
        width: CELL_WIDTH,
        height: CELL_WIDTH * 1.2,
        alignItems: 'center',
        paddingTop: 4,
    },
    dimmedCell: {
        opacity: 0.3,
    },
    dateCircle: {
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    todayCircle: {
        backgroundColor: COLORS.textPrimary,
    },
    dateText: {
        ...TYPOGRAPHY.body,
        fontSize: 14,
    },
    todayText: {
        color: COLORS.background,
        fontWeight: '600',
    },
    indicators: {
        flexDirection: 'row',
        gap: 2,
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
    },
});
