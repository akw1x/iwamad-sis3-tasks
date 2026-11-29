import React from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TasksProvider } from '../src/context/TasksContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TasksProvider>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: '#1E3A8A' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '700' },
            contentStyle: { backgroundColor: '#F3F4F6' },
          }}
        >
          <Stack.Screen
            name="index"
            options={{ title: 'My Tasks' }}
          />
          <Stack.Screen
            name="new"
            options={{
              title: 'New Task',
              presentation: 'modal',
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="tasks/[id]"
            options={{ title: 'Task Details' }}
          />
          <Stack.Screen
            name="+not-found"
            options={{ title: 'Page Not Found' }}
          />
        </Stack>
      </TasksProvider>
    </GestureHandlerRootView>
  );
}