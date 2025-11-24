import React, { useState, useRef, useEffect } from 'react';
import './index.css';
import { Task } from './types/task';
import TaskModal from './components/TaskModal';
import Tube from './components/Tube';
import TaskBall from './components/TaskBall';
import Tooltip from './components/Tooltip';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [tooltip, setTooltip] = useState<{ visible: boolean; text: string; x: number; y: number }>({
    visible: false,
    text: '',
    x: 0,
    y: 0
  });
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const tooltipTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const pendingTasks = tasks.filter(task => !task.isCompleted);
  const completedTasks = tasks.filter(task => task.isCompleted);

  const handleAddTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (content: string) => {
    if (editingTask) {
      const updatedTasks = tasks.map(task =>
        task.id === editingTask.id
          ? { ...task, content, updatedAt: new Date() }
          : task
      );
      setTasks(updatedTasks);
    } else {
      const newTask: Task = {
        id: Date.now().toString(),
        content,
        createdAt: new Date(),
        updatedAt: new Date(),
        isCompleted: false
      };
      setTasks([...tasks, newTask]);
    }
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const handleToggleComplete = (task: Task) => {
    const updatedTasks = tasks.map(t =>
      t.id === task.id ? { ...t, isCompleted: !t.isCompleted, updatedAt: new Date() } : t
    );
    setTasks(updatedTasks);
  };

  const handleDragStart = (task: Task, e: React.DragEvent) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.dropEffect = 'move';
    e.dataTransfer.setData('text/html', e.currentTarget.innerHTML);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (targetIsCompleted: boolean, targetIndex?: number) => {
    if (draggedTask) {
      // 如果拖拽到不同状态的试管，切换任务状态
      if (draggedTask.isCompleted !== targetIsCompleted) {
        handleToggleComplete(draggedTask);
      } 
      // 如果拖拽到同一状态的试管，并且指定了目标索引，重新排序任务
      else if (targetIndex !== undefined) {
        // 创建tasks的副本
        const updatedTasks = [...tasks];
        // 找到源任务的索引
        const sourceIndex = updatedTasks.findIndex(task => task.id === draggedTask.id);
        
        if (sourceIndex !== -1) {
          // 从源位置移除任务
          const [movedTask] = updatedTasks.splice(sourceIndex, 1);
          // 找到目标位置
          let destIndex = updatedTasks.length;
          let count = 0;
          
          // 计算目标索引（只考虑同一状态的任务）
          for (let i = 0; i < updatedTasks.length; i++) {
            if (updatedTasks[i].isCompleted === targetIsCompleted) {
              if (count === targetIndex) {
                destIndex = i;
                break;
              }
              count++;
            }
          }
          
          // 在目标位置插入任务
          updatedTasks.splice(destIndex, 0, movedTask);
          
          // 更新状态
          setTasks(updatedTasks);
        }
      }
      
      setDraggedTask(null);
    }
  };

  const handleShowTooltip = (task: Task, e: React.MouseEvent) => {
    if (tooltipTimeoutRef.current) {
      clearTimeout(tooltipTimeoutRef.current);
    }
    
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      visible: true,
      text: task.content,
      x: rect.left + rect.width / 2,
      y: rect.top - 40
    });
  };

  const handleHideTooltip = () => {
    if (tooltipTimeoutRef.current) {
      clearTimeout(tooltipTimeoutRef.current);
      tooltipTimeoutRef.current = null;
    }
    setTooltip(prev => ({ ...prev, visible: false }));
  };

  const getEmoji = (index: number): string => {
    const emojis = ['😊', '🎉', '🎯', '💡', '⭐', '🔥', '💪', '🌟', '✨', '🎨'];
    return emojis[index % emojis.length];
  };

  return (
    <div className="app-container">
      <h1 className="app-title">🎯 任务试管</h1>
      
      <div className="add-task-container">
        <TaskBall 
          emoji="➕" 
          onClick={handleAddTask}
          className="add-task-ball"
        />
      </div>

      <div className="tubes-container">
        <Tube 
          label="待完成任务" 
          isCompleted={false}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          {pendingTasks.length === 0 ? (
            <div className="empty-tube">暂无任务</div>
          ) : (
            pendingTasks.map((task, index) => (
              <TaskBall
                key={task.id}
                emoji={getEmoji(index)}
                task={task}
                onDoubleClick={() => handleEditTask(task)}
                onLongPress={() => handleDeleteTask(task.id)}
                onMouseEnter={(e) => handleShowTooltip(task, e)}
                onMouseLeave={handleHideTooltip}
                draggable
                onDragStart={(e) => handleDragStart(task, e)}
              />
            ))
          )}
        </Tube>

        <Tube 
          label="已完成任务" 
          isCompleted={true}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          {completedTasks.length === 0 ? (
            <div className="empty-tube">暂无完成任务</div>
          ) : (
            completedTasks.map((task, index) => (
              <TaskBall
                key={task.id}
                emoji={getEmoji(index)}
                task={task}
                onDoubleClick={() => handleEditTask(task)}
                onLongPress={() => handleDeleteTask(task.id)}
                onMouseEnter={(e) => handleShowTooltip(task, e)}
                onMouseLeave={handleHideTooltip}
                draggable
                onDragStart={(e) => handleDragStart(task, e)}
              />
            ))
          )}
        </Tube>
      </div>

      {isModalOpen && (
        <TaskModal
          task={editingTask}
          onSave={handleSaveTask}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      <Tooltip
        text={tooltip.text}
        x={tooltip.x}
        y={tooltip.y}
        visible={tooltip.visible}
      />
    </div>
  );
};

export default App;
