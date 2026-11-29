import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Animated, {
  FadeInDown,
  FadeOutLeft,
  LinearTransition,
} from 'react-native-reanimated';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { Task, TaskPriority } from '../types/task';

interface TaskRowProps {
  task: Task;
  onPress: (id: number) => void;
  onDelete: (id: number) => void;
}

const PRIORITY_COLORS: Record<TaskPriority, string> = {
  High: '#DC2626',
  Medium: '#D97706',
  Low: '#059669',
};

export function TaskRow({ task, onPress, onDelete }: TaskRowProps) {
  const renderRightActions = () => (
    <Pressable
      onPress={() => onDelete(task.id)}
      style={({ pressed }) => [
        styles.deleteAction,
        pressed && styles.deleteActionPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Delete task ${task.title}`}
    >
      <Text style={styles.deleteActionText}>Delete</Text>
    </Pressable>
  );

  return (
    <Animated.View
      entering={FadeInDown.duration(260)}
      exiting={FadeOutLeft.duration(200)}
      layout={LinearTransition.springify()}
      style={styles.wrapper}
    >
      <ReanimatedSwipeable
        friction={2}
        rightThreshold={40}
        renderRightActions={renderRightActions}
        onSwipeableOpen={() => onDelete(task.id)}
      >
        <Pressable
          onPress={() => onPress(task.id)}
          style={({ pressed }) => [
            styles.row,
            pressed && styles.rowPressed,
          ]}
          accessibilityRole="button"
        >
          <View style={styles.mainInfo}>
            <View style={styles.titleRow}>
              <Text
                style={[styles.title, task.completed && styles.titleCompleted]}
                numberOfLines={1}
              >
                {task.title}
              </Text>
              <View
                style={[
                  styles.badge,
                  { backgroundColor: PRIORITY_COLORS[task.priority] },
                ]}
              >
                <Text style={styles.badgeText}>{task.priority}</Text>
              </View>
            </View>
            <Text style={styles.subtitle} numberOfLines={1}>
              {task.notes || 'No description'} • {task.createdAt}
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      </ReanimatedSwipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    minHeight: 68,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
  },
  rowPressed: {
    backgroundColor: '#EFF6FF',
    borderColor: '#93C5FD',
  },
  mainInfo: {
    flex: 1,
    paddingRight: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flexShrink: 1,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#6B7280',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  chevron: {
    fontSize: 22,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  deleteAction: {
    backgroundColor: '#DC2626',
    justifyContent: 'center',
    alignItems: 'center',
    width: 96,
    minHeight: 68,
    borderRadius: 12,
    marginLeft: 8,
  },
  deleteActionPressed: {
    backgroundColor: '#B91C1C',
  },
  deleteActionText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});