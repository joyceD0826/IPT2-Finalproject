import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  Keyboard, 
  Alert 
} from 'react-native';
import { Task } from '../types';
import { loadTasks, saveTasks } from '../storage/taskStorage';
import { StatsPanel } from '../components/StatsPanel';
import { TaskItem } from '../components/TaskItem';

export const HomeScreen = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const fetchTasks = async () => {
      const storedTasks = await loadTasks();
      setTasks(storedTasks);
    };
    fetchTasks();
  }, []);

  const updateTasks = async (newTasks: Task[]) => {
    setTasks(newTasks);
    await saveTasks(newTasks);
  };

  const handleAddTask = () => {
    if (input.trim() === '') return;
    const newTask: Task = {
      id: Date.now().toString(),
      title: input.trim(),
      completed: false,
    };
    updateTasks([newTask, ...tasks]);
    setInput('');
    Keyboard.dismiss();
  };

  const handleToggleTask = (id: string) => {
    const updated = tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    updateTasks(updated);
  };

  const handleDeleteTask = (id: string) => {
    const updated = tasks.filter(task => task.id !== id);
    updateTasks(updated);
  };

  const handleMarkAllComplete = () => {
    if (tasks.length === 0) return;
    const updated = tasks.map(task => ({ ...task, completed: true }));
    updateTasks(updated);
  };

  const handleDeleteAllCompleted = () => {
    const completedCount = tasks.filter(t => t.completed).length;
    if (completedCount === 0) {
      Alert.alert('Info', 'There are no completed tasks to delete.');
      return;
    }

    Alert.alert(
      'Clear Completed',
      `Delete all ${completedCount} completed tasks? This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive', 
          onPress: () => {
            const updated = tasks.filter(task => !task.completed);
            updateTasks(updated);
          } 
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {}
      <StatsPanel tasks={tasks} />

      {/* Input Form */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="What needs to be done?"
          placeholderTextColor="#C7B7A3"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity 
          style={[styles.addButton, input.trim() === '' && styles.addButtonDisabled]} 
          onPress={handleAddTask}
          disabled={input.trim() === ''}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem 
            task={item} 
            onToggle={handleToggleTask} 
            onDelete={handleDeleteTask} 
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>📝</Text>
            <Text style={styles.emptyTitle}>Your list is clean!</Text>
            <Text style={styles.emptySubtitle}>Add a task above to kickstart your day.</Text>
          </View>
        }
      />

      {}
      {tasks.length > 0 && (
        <View style={styles.actionFooter}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleMarkAllComplete}>
            <Text style={styles.actionBtnText}>✓ Mark All Complete</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, styles.dangerBtn]} onPress={handleDeleteAllCompleted}>
            <Text style={[styles.actionBtnText, styles.dangerBtnText]}>🗑️ Clear Completed</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8D8C4', 
    paddingHorizontal: '4%',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: '4%',
  },
  input: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: '4%',
    paddingVertical: '3%',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C7B7A3',    
    fontSize: 16,
    color: '#333333',
  },
  addButton: {
    backgroundColor: '#6D2932', 
    paddingHorizontal: '6%',
    justifyContent: 'center',
    borderRadius: 8,
    marginLeft: '3%',
  },
  addButtonDisabled: {
    backgroundColor: '#C7B7A3', 
    opacity: 0.6,
  },
  addButtonText: {
    color: '#E8D8C4',           
    fontWeight: 'bold',
    fontSize: 16,
  },
  listContent: {
    paddingBottom: '20%',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: '20%',
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: '2%',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6D2932',       
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6D2932',       
    opacity: 0.7,
    marginTop: '1%',
    textAlign: 'center',
  },
  actionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: '3%',
    backgroundColor: '#E8D8C4', 
    borderTopWidth: 1,
    borderColor: '#C7B7A3',    
  },
  actionBtn: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingVertical: '3%',
    marginHorizontal: '1%',
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C7B7A3',   
  },
  dangerBtn: {
    borderColor: '#6D2932',   
    backgroundColor: '#fef2f2',
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#56C24F',          
  },
  dangerBtnText: {
    color: '#6D2932',         
  },
});