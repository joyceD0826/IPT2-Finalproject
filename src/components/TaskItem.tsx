import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  const handleDeletePress = () => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${task.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(task.id) },
      ]
    );
  };

  return (
    <View style={[styles.container, task.completed && styles.completedContainer]}>
      <TouchableOpacity 
        style={styles.checkboxContainer} 
        onPress={() => onToggle(task.id)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, task.completed && styles.checkboxChecked]}>
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={[styles.title, task.completed && styles.completedTitle]}>
          {task.title}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={handleDeletePress}
        activeOpacity={0.7}
      >
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: '4%',
    borderRadius: 8,
    marginVertical: '1.5%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#C7B7A3',
  },
  completedContainer: {
    opacity: 0.6,
    backgroundColor: '#E8D8C4', 
  },
  checkboxContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#6D2932', 
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '4%',
  },
  checkboxChecked: {
    backgroundColor: '#6D2932', 
  },
  checkmark: {
    color: '#E8D8C4', 
    fontWeight: 'bold',
    fontSize: 14,
  },
  title: {
    fontSize: 16,
    color: '#6D2932', 
    flex: 1,
    flexWrap: 'wrap',
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#C7B7A3', 
  },
  deleteButton: {
    padding: '2%',
  },
  deleteText: {
    fontSize: 18,
    color: '#6D2932', 
  },
});