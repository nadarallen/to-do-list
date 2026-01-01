import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, KeyboardAvoidingView, Platform, Keyboard } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../styles/theme';
import { Priority, PRIORITY_COLORS } from '../types/task';
import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from 'date-fns';
import { X, Calendar as CalendarIcon, Clock } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface TaskInputModalProps {
    isVisible: boolean;
    onClose: () => void;
    onSubmit: (title: string, date: string, deadline: string, priority: Priority) => Promise<void>;
    initialDate?: Date;
}

export default function TaskInputModal({ isVisible, onClose, onSubmit, initialDate }: TaskInputModalProps) {
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState<Priority>('medium');
    const [deadline, setDeadline] = useState(initialDate || new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    const insets = useSafeAreaInsets();

    useEffect(() => {
        if (isVisible) {
            if (initialDate) setDeadline(initialDate);
            // Keyboard.dismiss(); // Optional: Focus input automatically?
        }
    }, [isVisible, initialDate]);

    const handleSave = async () => {
        if (!title.trim()) return;

        const dateStr = format(deadline, 'yyyy-MM-dd');
        const isoDeadline = deadline.toISOString();

        await onSubmit(title, dateStr, isoDeadline, priority);
        setTitle('');
        setPriority('medium');
        onClose();
    };

    const handleDateChange = (event: any, selectedDate?: Date) => {
        setShowDatePicker(false);
        if (selectedDate) {
            const newDate = new Date(deadline);
            newDate.setFullYear(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
            setDeadline(newDate);
        }
    };

    const handleTimeChange = (event: any, selectedDate?: Date) => {
        setShowTimePicker(false);
        if (selectedDate) {
            const newDate = new Date(deadline);
            newDate.setHours(selectedDate.getHours(), selectedDate.getMinutes());
            setDeadline(newDate);
        }
    };

    return (
        <Modal visible={isVisible} animationType="slide" transparent>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.overlay}
            >
                <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />

                <View style={[styles.container, { paddingBottom: insets.bottom + SPACING.md }]}>
                    <View style={styles.header}>
                        <Text style={TYPOGRAPHY.h2}>New Task</Text>
                        <TouchableOpacity onPress={onClose}>
                            <X size={24} color={COLORS.textSecondary} />
                        </TouchableOpacity>
                    </View>

                    <TextInput
                        style={styles.input}
                        placeholder="What needs to be done?"
                        placeholderTextColor={COLORS.textTertiary}
                        value={title}
                        onChangeText={setTitle}
                        autoFocus
                    />

                    <View style={styles.controls}>
                        {/* Priority Selector */}
                        <View style={styles.priorityRow}>
                            {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                                <TouchableOpacity
                                    key={p}
                                    onPress={() => setPriority(p)}
                                    style={[
                                        styles.priorityChip,
                                        priority === p && { backgroundColor: PRIORITY_COLORS[p] + '20', borderColor: PRIORITY_COLORS[p] }
                                    ]}
                                >
                                    <View style={[styles.dot, { backgroundColor: PRIORITY_COLORS[p] }]} />
                                    <Text style={[styles.priorityText, priority === p && { color: PRIORITY_COLORS[p], fontWeight: '600' }]}>
                                        {p.charAt(0).toUpperCase() + p.slice(1)}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Date/Time Row */}
                        <View style={styles.dateTimeRow}>
                            <TouchableOpacity style={styles.timeButton} onPress={() => setShowDatePicker(true)}>
                                <CalendarIcon size={16} color={COLORS.textSecondary} />
                                <Text style={styles.timeText}>{format(deadline, 'MMM d')}</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.timeButton} onPress={() => setShowTimePicker(true)}>
                                <Clock size={16} color={COLORS.textSecondary} />
                                <Text style={styles.timeText}>{format(deadline, 'HH:mm')}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                        <Text style={styles.saveText}>Save Task</Text>
                    </TouchableOpacity>

                    {(showDatePicker || showTimePicker) && (
                        <DateTimePicker
                            value={deadline}
                            mode={showDatePicker ? 'date' : 'time'}
                            display="default"
                            onChange={showDatePicker ? handleDateChange : handleTimeChange}
                        />
                    )}

                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    container: {
        backgroundColor: COLORS.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: SPACING.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    input: {
        ...TYPOGRAPHY.h2,
        marginBottom: SPACING.xl,
    },
    controls: {
        gap: SPACING.lg,
        marginBottom: SPACING.xl,
    },
    priorityRow: {
        flexDirection: 'row',
        gap: SPACING.sm,
    },
    priorityChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 6,
    },
    priorityText: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    dateTimeRow: {
        flexDirection: 'row',
        gap: SPACING.md,
    },
    timeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        backgroundColor: COLORS.pressed,
        borderRadius: 8,
        gap: 6,
    },
    timeText: {
        fontSize: 14,
        color: COLORS.textPrimary,
        fontWeight: '500',
    },
    saveButton: {
        backgroundColor: COLORS.textPrimary,
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    saveText: {
        color: COLORS.background,
        fontWeight: '700',
        fontSize: 16,
    },
});
