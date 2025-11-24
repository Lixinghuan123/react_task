import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import type { Task } from '../types/task';

interface TaskBallProps {
  task: Task;
  onDragStart?: (task: Task) => void;
  onDragEnd?: () => void;
  onClick?: (e: React.MouseEvent) => void;
  onDoubleClick?: () => void;
  onLongPress?: () => void;
}

const Ball = styled.div<{ isDragging?: boolean }>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  user-select: none;
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  ${props => props.isDragging && `
    opacity: 0.5;
    transform: scale(1.2);
  `}
`;

const TaskBall: React.FC<TaskBallProps> = ({ 
  task, 
  onDragStart, 
  onDragEnd, 
  onClick, 
  onDoubleClick, 
  onLongPress 
}) => {
  const [isLongPress, setIsLongPress] = useState(false);
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);

  const handleMouseDown = () => {
    const timer = setTimeout(() => {
      setIsLongPress(true);
      if (onLongPress) onLongPress();
    }, 500);
    setLongPressTimer(timer);
  };

  const handleMouseUp = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleMouseLeave = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (!isLongPress && onClick) {
      onClick(e);
    }
    setIsLongPress(false);
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', task.id);
    if (onDragStart) onDragStart(task);
  };

  const handleDragEnd = () => {
    if (onDragEnd) onDragEnd();
  };

  useEffect(() => {
    return () => {
      if (longPressTimer) {
        clearTimeout(longPressTimer);
      }
    };
  }, [longPressTimer]);

  return (
    <Ball
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      onDoubleClick={onDoubleClick}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      😊
    </Ball>
  );
};

export default TaskBall;
