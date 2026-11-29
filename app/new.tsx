import React, { useRef, useState, ComponentRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTasks } from '../src/context/TasksContext';
import { TaskPriority } from '../src/types/task';

const PRIORITIES: TaskPriority[] = ['Low', 'Medium', 'High'];

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const router = useRouter();

  const [title, setTitle] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [priority, setPriority] = useState<TaskPriority>('Medium');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const notesInputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const handleSave = (): void => {
    if (!title.trim()) {
      setErrorMessage('Enter a task title - an empty task cannot be saved.');
      return;
    }

    setErrorMessage('');
    addTask({ title, notes, priority });
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>Task title *</Text>
        <TextInput
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (errorMessage) setErrorMessage('');
          }}
          placeholder="e.g., Submit SIS 3 on Teams"
          placeholderTextColor="#9CA3AF"
          style={[styles.input, errorMessage ? styles.inputError : null]}
          returnKeyType="next"
          onSubmitEditing={() => notesInputRef.current?.focus()}
          blurOnSubmit={false}
          autoFocus
        />

        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}

        <Text style={styles.label}>Priority</Text>
        <View style={styles.priorityRow}>
          {PRIORITIES.map((item) => {
            const active = priority === item;
            return (
              <Pressable
                key={item}
                onPress={() => setPriority(item)}
                style={({ pressed }) => [
                  styles.priorityButton,
                  active && styles.priorityButtonActive,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
              >
                <Text
                  style={[
                    styles.priorityText,
                    active && styles.priorityTextActive,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>Notes</Text>
        <TextInput
          ref={notesInputRef}
          value={notes}
          onChangeText={setNotes}
          placeholder="Additional task details..."
          placeholderTextColor="#9CA3AF"
          style={[styles.input, styles.notesInput]}
          returnKeyType="done"
          onSubmitEditing={handleSave}
        />

        <Pressable
          onPress={handleSave}
          style={({ pressed }) => [
            styles.saveButton,
            pressed && styles.saveButtonPressed,
          ]}
          accessibilityRole="button"
        >
          <Text style={styles.saveButtonText}>Save task</Text>
        </Pressable>

        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          style={({ pressed }) => [
            styles.cancelButton,
            pressed && styles.cancelButtonPressed,
          ]}
          accessibilityRole="button"
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    minHeight: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: '#111827',
  },
  inputError: {
    borderColor: '#DC2626',
    borderWidth: 1.5,
  },
  notesInput: {
    minHeight: 88,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
  errorText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 10,
  },
  priorityButton: {
    flex: 1,
    minHeight: 46,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  priorityButtonActive: {
    backgroundColor: '#1E3A8A',
    borderColor: '#1E3A8A',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  priorityTextActive: {
    color: '#FFFFFF',
  },
  saveButton: {
    minHeight: 50,
    backgroundColor: '#16A34A',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  saveButtonPressed: {
    backgroundColor: '#15803D',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelButton: {
    minHeight: 48,
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  cancelButtonPressed: {
    backgroundColor: '#D1D5DB',
  },
  cancelButtonText: {
    color: '#374151',
    fontSize: 15,
    fontWeight: '600',
  },
});