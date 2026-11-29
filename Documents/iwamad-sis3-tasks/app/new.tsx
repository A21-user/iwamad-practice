
import { useState } from 'react';
import { router } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import { useTasks } from '../src/context/TasksContext';

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  function handleSave() {
    if (!title.trim()) {
      setError('Please enter a task title.');
      return;
    }

    addTask(title.trim(), notes.trim());

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Create a task</Text>

        <Text style={styles.label}>Title</Text>

        <TextInput
          style={[styles.input, error ? styles.inputError : null]}
          placeholder="Enter task title"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            setError('');
          }}
          maxLength={100}
          returnKeyType="done"
          onSubmitEditing={handleSave}
        />

        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : null}

        <Text style={styles.label}>Notes (optional)</Text>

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
          style={({ pressed }) => [
            styles.button,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.buttonText}>Save task</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 20,
    flexGrow: 1,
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
    minHeight: 48,
    marginBottom: 20,
  },
  inputError: {
    borderColor: '#dc2626',
  },
  error: {
    color: '#dc2626',
    fontSize: 14,
    marginTop: -12,
    marginBottom: 16,
  },
  notesInput: {
    minHeight: 120,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 16,
    minHeight: 48,
    borderRadius: 12,
    alignItems: 'center',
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
