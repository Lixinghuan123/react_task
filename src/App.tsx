import React, { useState, useCallback } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import TestTube from './components/TestTube';
import TaskBall from './components/TaskBall';
import TaskModal from './components/TaskModal';
import TaskTooltip from './components/TaskTooltip';
import type { Task } from './types/task';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  #root {
    width: 100%;
  }
`;

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  min-height: 100vh;
`;

const Title = styled.h1`
  font-size: 48px;
  font-weight: bold;
  color: white;
  margin-bottom: 40px;
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  text-align: center;
`;

const TubesContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 40px;
  margin-bottom: 40px;
  flex-wrap: wrap;
`;

const AddTaskContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`;

const AddTaskButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  margin: 0;
`;

const AddTaskLabel = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: white;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  text-align: center;
`;

const App: React.FC = () => {
  const [pendingTasks, setPendingTasks] = useState<Task[]>([]);
  const [completedTasks, setCompletedTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [tooltipTask, setTooltipTask] = useState<Task | undefined>();
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const handleAddTask = useCallback(() => {
    setEditingTask(undefined);
    setIsModalOpen(true);
  }, []);

  const handleCloseTooltip = useCallback(() => {
    setTooltipVisible(false);
  }, []);

  // 点击页面其他地方关闭气泡
  React.useEffect(() => {
    const handleClickOutside = () => {
      handleCloseTooltip();
    };

    if (tooltipVisible) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [tooltipVisible, handleCloseTooltip]);

  const handleSaveTask = useCallback((task: Task) => {
    if (editingTask) {
      // Edit existing task
      if (editingTask.completedAt) {
        // Task was completed, update in completedTasks
        setCompletedTasks(prev => prev.map(t => t.id === task.id ? task : t));
      } else {
        // Task was pending, update in pendingTasks
        setPendingTasks(prev => prev.map(t => t.id === task.id ? task : t));
      }
    } else {
      // Add new task to pending
      setPendingTasks(prev => [...prev, task]);
    }
  }, [editingTask]);

  const handleTaskClick = useCallback((task: Task, e: React.MouseEvent) => {
    e.stopPropagation(); // 阻止事件冒泡
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setTooltipTask(task);
    setTooltipPosition({ 
      x: rect.left + rect.width / 2, 
      y: rect.top - 10 
    });
    setTooltipVisible(true);
  }, []);

  const handleTaskDoubleClick = useCallback((task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
    setTooltipVisible(false);
  }, []);

  const handleTaskLongPress = useCallback((task: Task) => {
    if (window.confirm('确定要删除这个任务吗？')) {
      if (task.completedAt) {
        setCompletedTasks(prev => prev.filter(t => t.id !== task.id));
      } else {
        setPendingTasks(prev => prev.filter(t => t.id !== task.id));
      }
    }
    setTooltipVisible(false);
  }, []);

  const handleTaskDrop = useCallback((taskId: string, targetType: 'pending' | 'completed') => {
    // Find the task in either pending or completed tasks
    const task = [...pendingTasks, ...completedTasks].find(t => t.id === taskId);
    if (!task) return;

    // Remove from current list
    if (task.completedAt) {
      setCompletedTasks(prev => prev.filter(t => t.id !== taskId));
    } else {
      setPendingTasks(prev => prev.filter(t => t.id !== taskId));
    }

    // Add to target list with appropriate completedAt
    if (targetType === 'completed') {
      setCompletedTasks(prev => [...prev, { ...task, completedAt: new Date() }]);
    } else {
      setPendingTasks(prev => [...prev, { ...task, completedAt: undefined }]);
    }
  }, [pendingTasks, completedTasks]);



  return (
    <>
      <GlobalStyle />
      <AppContainer>
        <Title>任务试管</Title>
        
        <TubesContainer>
          <TestTube
            tasks={pendingTasks}
            onTaskClick={(task, e) => handleTaskClick(task, e)}
            onTaskDoubleClick={handleTaskDoubleClick}
            onTaskLongPress={handleTaskLongPress}
            onTaskDrop={(task) => handleTaskDrop(task.id, 'pending')}
            type="pending"
          />
          
          <TestTube
            tasks={completedTasks}
            onTaskClick={(task, e) => handleTaskClick(task, e)}
            onTaskDoubleClick={handleTaskDoubleClick}
            onTaskLongPress={handleTaskLongPress}
            onTaskDrop={(task) => handleTaskDrop(task.id, 'completed')}
            type="completed"
          />
        </TubesContainer>

        <AddTaskContainer>
          <AddTaskButton onClick={handleAddTask}>
            <TaskBall task={{} as Task} />
          </AddTaskButton>
          <AddTaskLabel>点击添加新任务</AddTaskLabel>
        </AddTaskContainer>

        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveTask}
          task={editingTask}
        />

        {tooltipTask && (
          <TaskTooltip
            task={tooltipTask}
            isVisible={tooltipVisible}
            position={tooltipPosition}
          />
        )}
      </AppContainer>
    </>
  );
}

export default App
