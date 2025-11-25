import React from 'react';
import ReactMarkdown from 'react-markdown';
import type { Task } from '../types/Task';

interface TaskDetailsProps {
  task: Task;
  onClose: () => void;
}

const TaskDetails: React.FC<TaskDetailsProps> = ({ task, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold text-gray-800">任务详情</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              任务内容
            </label>
            <div className="text-gray-700 whitespace-pre-wrap">
              <ReactMarkdown>{task.content}</ReactMarkdown>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              创建时间
            </label>
            <p className="text-gray-700">{new Date(task.createdAt).toLocaleString()}</p>
          </div>

          {task.updatedAt && (
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                更新时间
              </label>
              <p className="text-gray-700">{new Date(task.updatedAt).toLocaleString()}</p>
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
