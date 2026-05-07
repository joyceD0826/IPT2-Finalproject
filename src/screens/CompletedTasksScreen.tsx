import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'CompletedTasks'>;

export const CompletedTasksScreen: React.FC<Props> = ({ route }) => {
  const { tasks } = route.params;
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <View style={styles.container}>
      <FlatList
        data={completedTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.text}>{item.title}</Text>
            <Text style={styles.status}>✓ Done</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No completed tasks found.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f5f7', padding: '4%' },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: '4%', backgroundColor: '#fff', borderRadius: 8, marginVertical: '1%' },
  text: { fontSize: 16, textDecorationLine: 'line-through', color: '#8e8e93', flex: 1 },
  status: { color: 'green', fontWeight: 'bold', fontSize: 12 },
  empty: { textAlign: 'center', marginTop: '20%', color: '#718096' },
});