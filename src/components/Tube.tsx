import React, { useRef } from 'react';

interface TubeProps {
  label: string;
  isCompleted: boolean;
  children: React.ReactNode;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (targetIsCompleted: boolean, targetIndex?: number) => void;
}

const Tube: React.FC<TubeProps> = ({ label, isCompleted, children, onDragOver, onDrop }) => {
  const tubeRef = useRef<HTMLDivElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    
    if (tubeRef.current) {
      const taskBalls = Array.from(tubeRef.current.querySelectorAll('.task-ball'));
      let targetIndex = taskBalls.length;
      
      // 计算目标索引（水平布局使用clientX）
      const clientX = e.clientX;
      for (let i = 0; i < taskBalls.length; i++) {
        const rect = taskBalls[i].getBoundingClientRect();
        if (clientX < rect.left + rect.width / 2) {
          targetIndex = i;
          break;
        }
      }
      
      onDrop(isCompleted, targetIndex);
    } else {
      onDrop(isCompleted);
    }
  };

  return (
    <div className="tube-wrapper">
      <div 
        ref={tubeRef}
        className={`tube ${isCompleted ? 'completed' : ''}`}
        onDragOver={onDragOver}
        onDrop={handleDrop}
      >
        <div className="tube-label">{label}</div>
        {children}
      </div>
    </div>
  );
};

export default Tube;
