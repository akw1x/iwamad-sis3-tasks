import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useTasks } from '../../src/context/TasksContext';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { getTaskById, deleteTask, toggleTask } = useTasks();

  const numericId = Number(id);
  const task = Number.isFinite(numericId) ? getTaskById(numericId) : undefined;

  const handleBackToList = (): void => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleDelete = (): void => {
    if (!task) return;
    deleteTask(task.id);
    handleBackToList();
  };

  if (!task) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Task Not Found' }} />
        <View style={styles.card}>
          <Text style={styles.notFoundTitle}>Task Not Found</Text>
          <Text style={styles.notFoundText}>
            Task with ID "{id ?? ''}" does not exist or has been deleted.
          </Text>
          <Pressable
            onPress={() => router.replace('/')}
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.primaryButtonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>Back to Task List</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: task.title }} />

      <View style={styles.card}>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Priority: {task.priority}</Text>
          <Text style={styles.metaLabel}>Created: {task.createdAt}</Text>
        </View>

        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.status}>
          Status: {task.completed ? 'Completed' : 'In Progress'}
        </Text>

        <Text style={styles.notesHeader}>Description</Text>
        <Text style={styles.notes}>
          {task.notes || 'No description added for this task.'}
        </Text>
      </View>

      <Pressable
        onPress={() => toggleTask(task.id)}
        style={({ pressed }) => [
          styles.primaryButton,
          pressed && styles.primaryButtonPressed,
        ]}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>
          {task.completed ? 'Mark as Incomplete' : 'Mark as Completed'}
        </Text>
      </Pressable>

      <Pressable
        onPress={handleDelete}
        style={({ pressed }) => [
          styles.deleteButton,
          pressed && styles.deleteButtonPressed,
        ]}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>Delete Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  metaLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
    marginBottom: 16,
  },
  notesHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 4,
  },
  notes: {
    fontSize: 15,
    lineHeight: 22,
    color: '#1F2937',
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#DC2626',
    marginBottom: 8,
  },
  notFoundText: {
    fontSize: 15,
    color: '#4B5563',
    marginBottom: 18,
    lineHeight: 21,
  },
  primaryButton: {
    minHeight: 48,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 16,
  },
  primaryButtonPressed: {
    backgroundColor: '#1D4ED8',
  },
  deleteButton: {
    minHeight: 48,
    backgroundColor: '#DC2626',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  deleteButtonPressed: {
    backgroundColor: '#B91C1C',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});