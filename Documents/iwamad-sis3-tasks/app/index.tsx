
import { router } from 'expo-router';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
} from 'react-native-reanimated';
import { useTasks } from '../src/context/TasksContext';

export default function TasksScreen() {
  const { tasks, deleteTask } = useTasks();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Tasks</Text>

      <Text style={styles.subtitle}>
        Total tasks: {tasks.length}
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => router.push('/new')}
      >
        <Text style={styles.buttonText}>+ New task</Text>
      </Pressable>

      <Text style={styles.hint}>
        Tap to open. Long press to delete.
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Animated.View
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(250)}
            layout={LinearTransition}
          >
            <Pressable
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}
              onPress={() => router.push(`/tasks/${item.id}`)}
              onLongPress={() => deleteTask(item.id)}
            >
              <Text style={styles.taskTitle}>
                {item.title}
              </Text>

              <Text style={styles.notes}>
                {item.notes}
              </Text>
            </Pressable>
          </Animated.View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No tasks yet. Create your first task!
          </Text>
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
    minHeight: 48,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  hint: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 18,
    minHeight: 64,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
  },
  cardPressed: {
    backgroundColor: '#dbeafe',
    borderColor: '#2563eb',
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
