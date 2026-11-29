import { router } from 'expo-router';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTasks } from '../src/context/TasksContext';

export default function TasksScreen() {
  const { tasks } = useTasks();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Tasks</Text>

      <Text style={styles.subtitle}>
        Total tasks: {tasks.length}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/new')}
      >
        <Text style={styles.buttonText}>+ New task</Text>
      </Pressable>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push(`/tasks/${item.id}`)}
          >
            <Text style={styles.taskTitle}>{item.title}</Text>
            <Text style={styles.notes}>{item.notes}</Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No tasks yet</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1e293b',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 6,
  },
  notes: {
    fontSize: 14,
    color: '#64748b',
  },
  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#64748b',
    fontSize: 16,
  },
});