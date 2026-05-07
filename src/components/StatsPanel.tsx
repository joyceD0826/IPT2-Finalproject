import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Task } from '../types';

interface StatsPanelProps {
  tasks: Task[];
}

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const StatsPanel: React.FC<StatsPanelProps> = ({ tasks }) => {
  const navigation = useNavigation<NavigationProp>();

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <View style={styles.container}>
      <Pressable 
        style={[styles.card, styles.totalCard]} 
        onPress={() => navigation.navigate('TotalTasks', { tasks })}
      >
        <Text style={styles.value}>{total}</Text>
        <Text style={styles.label}>Total</Text>
      </Pressable>

      <Pressable 
        style={[styles.card, styles.completedCard]} 
        onPress={() => navigation.navigate('CompletedTasks', { tasks })}
      >
        <Text style={styles.value}>{completed}</Text>
        <Text style={styles.label}>Completed</Text>
      </Pressable>

      <Pressable 
        style={[styles.card, styles.pendingCard]} 
        onPress={() => navigation.navigate('PendingTasks', { tasks })}
      >
        <Text style={styles.value}>{pending}</Text>
        <Text style={styles.label}>Pending</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: '4%',
  },
  card: {
    flex: 1,
    padding: '3%',
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: '1%',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  totalCard: { 
    backgroundColor: '#6D2932' 
  },

  completedCard: { 
    backgroundColor: '#56C24F' 
  },

  pendingCard: { 
    backgroundColor: '#C7B7A3' 
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#E8D8C4', 
  },
  label: {
    fontSize: 12,
    color: '#E8D8C4', 
    fontWeight: '600',
    marginTop: 2,
    textTransform: 'uppercase',
  },
});