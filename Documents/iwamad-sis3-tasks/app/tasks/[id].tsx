
import { router, Stack, useLocalSearchParams } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTasks } from '../../src/context/TasksContext';

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask } = useTasks();

  const task = tasks.find((item) => item.id === Number(id));

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Task not found</Text>

        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.pressed,
          ]}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.buttonText}>Back to tasks</Text>
        </Pressable>
      </View>
    );
  }

  function handleDelete() {
    deleteTask(Number(id));
    router.replace('/');
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: task.title }} />

      <View style={styles.card}>
        <Text style={styles.label}>Task title</Text>
        <Text style={styles.title}>{task.title}</Text>

        <Text style={styles.label}>Notes</Text>
        <Text style={styles.notes}>
          {task.notes || 'No notes'}
        </Text>
      </View>

      <Pressable
        onPress={handleDelete}
        style={({ pressed }) => [
          styles.deleteButton,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.buttonText}>Delete task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8fafc',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 20,
  },
  notes: {
    fontSize: 16,
    color: '#475569',
    lineHeight: 24,
  },
  deleteButton: {
    backgroundColor: '#dc2626',
    padding: 16,
    minHeight: 48,
    borderRadius: 12,
    alignItems: 'center',
  },
  backButton: {
    backgroundColor: '#2563eb',
    padding: 16,
    minHeight: 48,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.7,
  },
});
