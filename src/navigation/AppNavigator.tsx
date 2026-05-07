import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { HomeScreen } from '../screens/HomeScreen';
import { TotalTasksScreen } from '../screens/TotalTasksScreen';
import { CompletedTasksScreen } from '../screens/CompletedTasksScreen';
import { PendingTasksScreen } from '../screens/PendingTasksScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#6D2932' }, 
        headerTintColor: '#E8D8C4',                  
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'Task Manager' }} 
      />
      <Stack.Screen 
        name="TotalTasks" 
        component={TotalTasksScreen} 
        options={{ title: 'All Tasks' }} 
      />
      <Stack.Screen 
        name="CompletedTasks" 
        component={CompletedTasksScreen} 
        options={{ title: 'Completed Tasks' }} 
      />
      {}
      <Stack.Screen 
        name="PendingTasks" 
        component={PendingTasksScreen} 
        options={{ title: 'Pending Tasks' }} 
      />
    </Stack.Navigator>
  );
};