export interface Task {
  id: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  isCompleted: boolean;
}