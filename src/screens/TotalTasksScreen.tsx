import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'TotalTasks'>;

export const TotalTasksScreen: React.FC<Props> = ({ route }) => {
  const { tasks } = route.params;

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={[styles.text, item.completed && styles.lineThrough]}>{item.title}</Text>
            <Text style={styles.badge}>{item.completed ? 'Completed' : 'Pending'}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks created yet.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f5f7', padding: '4%' },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: '4%', backgroundColor: '#fff', borderRadius: 8, marginVertical: '1%' },
  text: { fontSize: 16, color: '#333', flex: 1 },
  lineThrough: { textDecorationLine: 'line-through', color: '#8e8e93' },
  badge: { fontSize: 12, color: '#007AFF', fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: '20%', color: '#718096' },
});