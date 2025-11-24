import React, { useState, useEffect } from 'react';
import { Task } from '../types/task';

interface TaskModalProps {
  task: Task | null;
  onSave: (content: string) => void;
  onClose: () => void;
}

const TaskModal: React.FC<TaskModalProps> = ({ task, onSave, onClose }) => {
  const [content, setContent] = useState('');
  const [createdAt, setCreatedAt] = useState<string>('');

  useEffect(() => {
    if (task) {
      setContent(task.content);
      setCreatedAt(task.createdAt.toLocaleString('zh-CN'));
    } else {
      setContent('');
      setCreatedAt(new Date().toLocaleString('zh-CN'));
    }
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onSave(content.trim());
    }
  };

  const handleFormat = () => {
    // 格式化功能：将每一行视为一个任务项
    const lines = content.split('\n').filter(line => line.trim());
    if (lines.length === 0) return;
    
    const formatted = lines.map((line, index) => {
      // 检查是否已经有编号
      if (/^\d+\.\s/.test(line)) {
        return line; // 保持原有编号
      }
      return `${index + 1}. ${line.trim()}`;
    }).join('\n');
    
    setContent(formatted);
  };

  const handleToggleStrike = () => {
    // 切换选中文字的划线效果
    const textarea = document.getElementById('task-editor') as HTMLTextAreaElement;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    
    if (selectedText) {
      let newText;
      if (selectedText.startsWith('~~') && selectedText.endsWith('~~')) {
        // 移除划线
        newText = content.substring(0, start) + selectedText.slice(2, -2) + content.substring(end);
      } else {
        // 添加划线
        newText = content.substring(0, start) + `~~${selectedText}~~` + content.substring(end);
      }
      setContent(newText);
      
      // 恢复选区
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start, end + (selectedText.startsWith('~~') ? -4 : 4));
      }, 0);
    } else {
      // 如果没有选中文本，在光标位置添加~~作为占位符
      const newText = content.substring(0, start) + '~~' + content.substring(end);
      setContent(newText);
      
      // 将光标定位在两个波浪线之间
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + 2, start + 2);
      }, 0);
    }
  };

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">
          {task ? '编辑任务' : '新建任务'}
        </h2>
        
        <form onSubmit={handleSubmit}>
          <textarea
            id="task-editor"
            className="task-editor"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="请输入任务内容..."
            rows={5}
            required
          />
          
          <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleToggleStrike}
              style={{ padding: '8px 16px', fontSize: '0.9rem' }}
            >
              🖋️ 划线
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleFormat}
              style={{ padding: '8px 16px', fontSize: '0.9rem' }}
            >
              📝 格式化
            </button>
          </div>
          
          <div className="task-info">
            {task ? '创建时间: ' : '创建时间将为: '}{createdAt}
          </div>
          
          <div className="modal-buttons">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="btn btn-primary">
              {task ? '保存修改' : '创建任务'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
