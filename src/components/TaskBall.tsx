import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { useDrag } from 'react-dnd';
import type { Task } from '../types/Task';

interface TaskBallProps {
  task: Task;
  onDoubleClick: () => void;
  onLongPress: () => void;
  onShowDetails: () => void;
}

const TaskBall: React.FC<TaskBallProps> = ({ task, onDoubleClick, onLongPress }) => {
  const [isPressing, setIsPressing] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'TASK',
    item: { task },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const handleMouseDown = () => {
    setIsPressing(true);
    const timer = setTimeout(() => {
      if (isPressing) {
        onLongPress();
      }
    }, 500);

    return () => clearTimeout(timer);
  };

  const handleMouseUp = () => {
    setIsPressing(false);
  };

  const handleMouseLeave = () => {
    setIsPressing(false);
  };

  return (
    <div
      ref={drag as any}
      className="relative inline-block"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={() => {
         handleMouseLeave();
         setShowTooltip(false);
       }}
      onDoubleClick={onDoubleClick}
      onMouseEnter={() => setShowTooltip(true)}
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <div
        className="w-18 h-18 rounded-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold shadow-xl cursor-move hover:scale-115 transition-all duration-300 hover:shadow-2xl"
      >
        {['😊', '🎉', '🌟', '🚀', '💪', '🎯', '✨', '🌈'][Math.floor(Math.random() * 8)]}
      </div>
      {showTooltip && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 p-2 bg-white rounded-lg shadow-lg border border-gray-200 text-sm max-w-xs">
          <div className="font-semibold">
            <ReactMarkdown>{task.content}</ReactMarkdown>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {new Date(task.createdAt).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
};

export default TaskBall;
