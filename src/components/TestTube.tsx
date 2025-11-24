import React, { useState } from 'react';
import styled from 'styled-components';
import TaskBall from './TaskBall';
import type { Task } from '../types/task';

interface TestTubeProps {
  tasks: Task[];
  onTaskClick: (task: Task, e: React.MouseEvent) => void;
  onTaskDoubleClick: (task: Task) => void;
  onTaskLongPress: (task: Task) => void;
  onTaskDrop: (task: Task) => void;
  type: 'pending' | 'completed';
}

const TubeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 20px;
`;

const Tube = styled.div<{ isOver?: boolean }>`
  width: 80px;
  height: 300px;
  border: 4px solid #333;
  border-radius: 20px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  padding: 10px;
  gap: 5px;
  overflow-y: auto;
  transition: all 0.3s ease;
  
  &::-webkit-scrollbar {
    width: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 2px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 2px;
  }
  
  ${props => props.isOver && `
    border-color: #667eea;
    background: linear-gradient(180deg, rgba(102, 126, 234, 0.2) 0%, rgba(102, 126, 234, 0.1) 100%);
  `}
`;

const TubeLabel = styled.div`
  margin-top: 10px;
  font-size: 18px;
  font-weight: bold;
  color: #333;
  text-align: center;
`;

const TestTube: React.FC<TestTubeProps> = ({ 
  tasks, 
  onTaskClick, 
  onTaskDoubleClick, 
  onTaskLongPress, 
 
  type 
}) => {
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(false);

    // The actual task data will be handled in the parent component
  };

  return (
    <TubeContainer>
      <Tube
        isOver={isOver}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {tasks.map(task => (
          <TaskBall
            key={task.id}
            task={task}
            onClick={(e) => onTaskClick(task, e)}
            onDoubleClick={() => onTaskDoubleClick(task)}
            onLongPress={() => onTaskLongPress(task)}
          />
        ))}
      </Tube>
      <TubeLabel>
        {type === 'pending' ? '待完成任务' : '已完成任务'}
      </TubeLabel>
    </TubeContainer>
  );
};

export default TestTube;
