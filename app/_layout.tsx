import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { TaskProvider } from '@/src/context/TaskContext';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <TaskProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Add Task' }} />
        </Stack>
        <StatusBar style="dark" />
      </TaskProvider>
    </SafeAreaProvider>
  );
}
