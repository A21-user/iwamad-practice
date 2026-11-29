
import { useState } from 'react';
import { router } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useTasks } from '../src/context/TasksContext';

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');

  function handleSave() {
    if (!title.trim()) return;

    addTask(title.trim(), notes.trim());
    router.back();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create a task</Text>

      <Text style={styles.label}>Title</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter task title"
        value={title}
        onChangeText={setTitle}
        maxLength={100}
      />

      <Text style={styles.label}>Notes</Text>

      <TextInput
        style={[styles.input, styles.notesInput]}
        placeholder="Enter task notes"
        value={notes}
        onChangeText={setNotes}
        multiline
        textAlignVertical="top"
      />

      <Pressable
        onPress={handleSave}
        disabled={!title.trim()}
        style={({ pressed }) => [
          styles.button,
          !title.trim() && styles.disabled,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.buttonText}>Save task</Text>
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
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 20,
  },
  notesInput: {
    minHeight: 120,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabled: {
    backgroundColor: '#94a3b8',
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});