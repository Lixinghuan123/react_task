import React, { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import type { Task } from './types/Task';
import TaskTube from './components/TaskTube';
import TaskModal from './components/TaskModal';
import TaskDetails from './components/TaskDetails';

const App: React.FC = () => {
  const [pendingTasks, setPendingTasks] = useState<Task[]>([]);
  const [completedTasks, setCompletedTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [, setIsDetailsOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [selectedTask, setSelectedTask] = useState<Task | undefined>();

  const handleAddTask = () => {
    setEditingTask(undefined);
    setIsModalOpen(true);
  };

  const handleSaveTask = (task: Task) => {
    if (editingTask) {
      // 编辑任务
      setPendingTasks(pendingTasks.map(t => t.id === task.id ? task : t));
      setCompletedTasks(completedTasks.map(t => t.id === task.id ? task : t));
    } else {
      // 新建任务
      setPendingTasks([...pendingTasks, task]);
    }
  };

  const handleTaskDrop = (task: Task) => {
    // 将任务从待完成移到已完成
    setPendingTasks(pendingTasks.filter(t => t.id !== task.id));
    setCompletedTasks([...completedTasks, task]);
  };

  const handleTaskDoubleClick = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleTaskLongPress = (taskId: string) => {
    // 删除任务
    setPendingTasks(pendingTasks.filter(t => t.id !== taskId));
    setCompletedTasks(completedTasks.filter(t => t.id !== taskId));
  };

  const handleShowDetails = (task: Task) => {
    setSelectedTask(task);
    setIsDetailsOpen(true);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gradient-to-br from-sky-100 via-purple-100 to-pink-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            任务管理系统
          </h1>

          {/* 新建任务按钮 */}
          <div className="flex justify-center mb-12">
            <div
              onClick={handleAddTask}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-2xl cursor-pointer hover:scale-110 transition-all duration-300 hover:shadow-3xl hover:rotate-12"
            >
              ✨
            </div>
          </div>

          {/* 试管容器 */}
          <div className="flex justify-around gap-12 flex-wrap">
            <div className="flex flex-col items-center gap-4">
              <div className="bg-white rounded-2xl shadow-lg p-4">
                <h2 className="text-2xl font-bold text-center text-gray-700">待完成任务</h2>
              </div>
              <TaskTube
                title=""
                tasks={pendingTasks}
                onTaskDrop={(task) => {
                  // 将任务从已完成移回待完成
                  setCompletedTasks(completedTasks.filter(t => t.id !== task.id));
                  setPendingTasks([...pendingTasks, task]);
                }}
                onTaskDoubleClick={handleTaskDoubleClick}
                onTaskLongPress={handleTaskLongPress}
                onShowDetails={handleShowDetails}
              />
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="bg-white rounded-2xl shadow-lg p-4">
                <h2 className="text-2xl font-bold text-center text-gray-700">已完成任务</h2>
              </div>
              <TaskTube
                title=""
                tasks={completedTasks}
                onTaskDrop={handleTaskDrop}
                onTaskDoubleClick={handleTaskDoubleClick}
                onTaskLongPress={handleTaskLongPress}
                onShowDetails={handleShowDetails}
              />
            </div>
          </div>
        </div>

        {/* 新建/编辑任务模态框 */}
        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveTask}
          editingTask={editingTask}
        />

        {/* 任务详情模态框 */}
        {selectedTask && (
          <TaskDetails
            task={selectedTask}
            onClose={() => setIsDetailsOpen(false)}
          />
        )}
      </div>
    </DndProvider>
  );
};

export default App;
