import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTasks } from '../src/context/TasksContext';
import { TaskRow } from '../src/components/TaskRow';
import { Task } from '../src/types/task';

export default function TaskListScreen() {
  const { tasks, deleteTask } = useTasks();
  const router = useRouter();

  const renderItem = ({ item }: { item: Task }) => (
    <TaskRow
      task={item}
      onPress={(id) => router.push(`/tasks/${id}`)}
      onDelete={deleteTask}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.hintText}>
          Tip: Swipe a task left to delete it.
        </Text>
        <Pressable
          onPress={() => router.push('/new')}
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
          accessibilityRole="button"
        >
          <Text style={styles.addButtonText}>+ Add Task</Text>
        </Pressable>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={[
          styles.listContent,
          tasks.length === 0 && styles.emptyContainer,
        ]}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Task list is empty</Text>
            <Text style={styles.emptySubtitle}>
              Tap "+ Add Task" to create your first item.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  topBar: {
    marginBottom: 12,
    gap: 10,
  },
  hintText: {
    fontSize: 13,
    color: '#4B5563',
    backgroundColor: '#E5E7EB',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  addButton: {
    minHeight: 48,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  addButtonPressed: {
    backgroundColor: '#1D4ED8',
    transform: [{ scale: 0.99 }],
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyBox: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});