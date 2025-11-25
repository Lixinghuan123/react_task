import React, { useState, useEffect } from 'react';
import type { Task } from '../types/Task';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  editingTask?: Task;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave, editingTask }) => {
  const [content, setContent] = useState('');
  const [createdAt, setCreatedAt] = useState(new Date());

  useEffect(() => {
    if (isOpen) {
      if (editingTask) {
        setContent(editingTask.content);
        setCreatedAt(new Date(editingTask.createdAt));
      } else {
        setContent('');
        setCreatedAt(new Date());
      }
    }
  }, [isOpen, editingTask]);

  const handleSave = () => {
    if (!content.trim()) return;

    const task: Task = editingTask
      ? {
          ...editingTask,
          content,
          updatedAt: new Date(),
        }
      : {
          id: Date.now().toString(),
          content,
          createdAt,
        };

    onSave(task);
    setContent(''); // 清空输入框
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full mx-4 transform transition-all duration-300 scale-100">
        <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          {editingTask ? '编辑任务' : '新建任务'}
        </h2>
        
        <div className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            创建时间
          </label>
          <p className="text-gray-700 font-medium">{createdAt.toLocaleString()}</p>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-600 mb-3">
            任务内容
          </label>
          <div className="border-2 border-gray-300 rounded-xl overflow-hidden shadow-sm">
            <div className="bg-gray-50 p-3 flex gap-2 border-b border-gray-200">
              <button
                onClick={() => setContent(`**${content}**`)}
                className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:shadow-md"
              >
                <strong>B</strong>
              </button>
              <button
                onClick={() => setContent(`*${content}*`)}
                className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:shadow-md"
              >
                <em>I</em>
              </button>
              <button
                onClick={() => setContent(`~${content}~`)}
                className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:shadow-md"
              >
                <s>S</s>
              </button>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full h-52 p-4 border-none focus:outline-none text-lg"
              placeholder="请输入任务内容..."
              rows={6}
            />
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-8 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-100 transition-all duration-200 font-medium"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
