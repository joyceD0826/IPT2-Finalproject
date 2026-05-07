export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export type RootStackParamList = {
  Home: undefined;
  TotalTasks: { tasks: Task[] };
  CompletedTasks: { tasks: Task[] };
  PendingTasks: { tasks: Task[] };
};