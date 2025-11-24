import React, { useState, useRef, useEffect } from 'react';
import { Task } from '../types/task';

interface TaskBallProps {
  emoji: string;
  task?: Task;
  onClick?: () => void;
  onDoubleClick?: () => void;
  onLongPress?: () => void;
  onMouseEnter?: (e: React.MouseEvent) => void;
  onMouseLeave?: () => void;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent) => void;
  className?: string;
}

const TaskBall: React.FC<TaskBallProps> = ({
  emoji,
  task,
  onClick,
  onDoubleClick,
  onLongPress,
  onMouseEnter,
  onMouseLeave,
  draggable = false,
  onDragStart,
  className = ''
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);
  const ballRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = () => {
    if (onLongPress) {
      const timer = setTimeout(() => {
        onLongPress();
      }, 500);
      setLongPressTimer(timer);
    }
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
    if (onMouseLeave) {
      onMouseLeave();
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    if (onDragStart) {
      onDragStart(e);
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  // 防止双击触发长按
  useEffect(() => {
    const handleDoubleClickPrevent = () => {
      if (longPressTimer) {
        clearTimeout(longPressTimer);
        setLongPressTimer(null);
      }
    };

    if (ballRef.current) {
      ballRef.current.addEventListener('dblclick', handleDoubleClickPrevent);
    }

    return () => {
      if (ballRef.current) {
        ballRef.current.removeEventListener('dblclick', handleDoubleClickPrevent);
      }
    };
  }, [longPressTimer]);

  return (
    <div
      ref={ballRef}
      className={`task-ball ${isDragging ? 'dragging' : ''} ${className}`}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={onMouseEnter}
      draggable={draggable}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {emoji}
    </div>
  );
};

export default TaskBall;
