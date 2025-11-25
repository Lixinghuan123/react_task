import React from 'react';
import { useDrop } from 'react-dnd';
import type { Task } from '../types/Task';
import TaskBall from './TaskBall';

interface TaskTubeProps {
  title: string;
  tasks: Task[];
  onTaskDrop: (task: Task) => void;
  onTaskDoubleClick: (task: Task) => void;
  onTaskLongPress: (taskId: string) => void;
  onShowDetails: (task: Task) => void;
}

const TaskTube: React.FC<TaskTubeProps> = ({ 
  title, 
  tasks, 
  onTaskDrop, 
  onTaskDoubleClick, 
  onTaskLongPress, 
  onShowDetails 
}) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: (item: { task: Task }) => {
      onTaskDrop(item.task);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div className="flex flex-col items-center">
      {title && <h2 className="text-xl font-bold mb-4 text-gray-700">{title}</h2>}
      <div
        ref={drop as any}
        className={`w-28 h-96 border-4 rounded-t-3xl rounded-b-3xl flex flex-col items-center justify-end p-4 gap-3 transition-all duration-300 shadow-lg ${
          isOver ? 'border-blue-500 bg-blue-50' : 'border-gray-400 bg-gradient-to-t from-white to-gray-50'
        }`}
      >
        {tasks.map((task) => (
          <TaskBall
            key={task.id}
            task={task}
            onDoubleClick={() => onTaskDoubleClick(task)}
            onLongPress={() => onTaskLongPress(task.id)}
            onShowDetails={() => onShowDetails(task)}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskTube;
