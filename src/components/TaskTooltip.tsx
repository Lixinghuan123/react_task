import React from 'react';
import styled from 'styled-components';
import type { Task } from '../types/task';
import { format } from 'date-fns';

interface TaskTooltipProps {
  task: Task;
  isVisible: boolean;
  position: { x: number; y: number };
}

const TooltipContainer = styled.div<{ isVisible: boolean; position: { x: number; y: number } }>`
  position: fixed;
  top: ${props => props.position.y}px;
  left: ${props => props.position.x}px;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  z-index: 1001;
  min-width: 280px;
  max-width: 350px;
  opacity: ${props => props.isVisible ? 1 : 0};
  visibility: ${props => props.isVisible ? 'visible' : 'hidden'};
  transform: ${props => props.isVisible ? 'translateY(0)' : 'translateY(-10px)'};
  transition: all 0.3s ease;
  pointer-events: ${props => props.isVisible ? 'auto' : 'none'};

  &::before {
    content: '';
    position: absolute;
    top: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-bottom: 8px solid white;
  }
`;

const TooltipTitle = styled.h3`
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin: 0 0 10px 0;
  line-height: 1.3;
`;

const TooltipDescription = styled.p`
  font-size: 14px;
  color: #666;
  margin: 0 0 15px 0;
  line-height: 1.5;
  white-space: pre-wrap;
`;

const TooltipInfo = styled.div`
  font-size: 12px;
  color: #999;
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const InfoLabel = styled.span`
  font-weight: 600;
`;

const InfoValue = styled.span`
  font-family: monospace;
`;

const TaskTooltip: React.FC<TaskTooltipProps> = ({ task, isVisible, position }) => {
  if (!isVisible) return null;

  return (
    <TooltipContainer isVisible={isVisible} position={position}>
      <TooltipTitle>{task.title}</TooltipTitle>
      {task.description && <TooltipDescription>{task.description}</TooltipDescription>}
      <TooltipInfo>
        <InfoRow>
          <InfoLabel>创建时间:</InfoLabel>
          <InfoValue>{format(task.createdAt, 'yyyy-MM-dd HH:mm:ss')}</InfoValue>
        </InfoRow>
        {task.completedAt && (
          <InfoRow>
            <InfoLabel>完成时间:</InfoLabel>
            <InfoValue>{format(task.completedAt, 'yyyy-MM-dd HH:mm:ss')}</InfoValue>
          </InfoRow>
        )}
      </TooltipInfo>
    </TooltipContainer>
  );
};

export default TaskTooltip;
