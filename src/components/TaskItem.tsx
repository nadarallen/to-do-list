import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task, PRIORITY_COLORS } from '../types/task';
import { COLORS, SPACING, TYPOGRAPHY } from '../styles/theme';
import { format, parseISO } from 'date-fns';
import { CheckCircle2, Circle } from 'lucide-react-native';

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onLongPress: (id: string) => void;
}

const TaskItem = memo(({ task, onToggle, onLongPress }: TaskItemProps) => {
    const handleToggle = () => onToggle(task.id);
    const handleLongPress = () => onLongPress(task.id);

    // Format time: "14:00"
    const timeString = format(parseISO(task.deadline), 'HH:mm');
    const isCompleted = task.isCompleted;

    return (
        <TouchableOpacity
            style={styles.container}
            onLongPress={handleLongPress}
            delayLongPress={300}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={`Task: ${task.title}, Priority: ${task.priority}`}
            accessibilityState={{ checked: isCompleted }}
        >
            {/* Priority Indicator Line */}
            <View style={[styles.priorityBar, { backgroundColor: PRIORITY_COLORS[task.priority] }]} />

            <View style={styles.content}>
                <TouchableOpacity onPress={handleToggle} hitSlop={10} style={styles.checkButton}>
                    {isCompleted ? (
                        <CheckCircle2 size={24} color={COLORS.textSecondary} />
                    ) : (
                        <Circle size={24} color={COLORS.textTertiary} />
                    )}
                </TouchableOpacity>

                <View style={styles.textContainer}>
                    <Text style={[
                        TYPOGRAPHY.body,
                        isCompleted && styles.completedText
                    ]} numberOfLines={1}>
                        {task.title}
                    </Text>
                    <Text style={TYPOGRAPHY.caption}>{timeString}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
});

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.md,
        backgroundColor: COLORS.background,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: COLORS.border,
        height: 64, // Fixed height for consistent rhythm
    },
    priorityBar: {
        width: 4,
        height: '60%',
        borderRadius: 2,
        marginRight: SPACING.md,
    },
    content: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkButton: {
        marginRight: SPACING.md,
    },
    textContainer: {
        flex: 1,
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: COLORS.textSecondary,
    },
});

export default TaskItem;
