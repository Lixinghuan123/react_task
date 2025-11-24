import React, { useEffect, useState } from 'react';

interface TooltipProps {
  text: string;
  x: number;
  y: number;
  visible: boolean;
}

const Tooltip: React.FC<TooltipProps> = ({ text, x, y, visible }) => {
  const [isVisible, setIsVisible] = useState(visible);

  useEffect(() => {
    setIsVisible(visible);
  }, [visible]);

  if (!isVisible) return null;

  // 解析划线格式 ~~text~~
  const renderText = (text: string) => {
    const parts = text.split(/(~~[^~]+~~)/g);
    return parts.map((part, index) => {
      if (part.startsWith('~~') && part.endsWith('~~')) {
        return (
          <span key={index} style={{ textDecoration: 'line-through' }}>
            {part.slice(2, -2)}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div
      className="tooltip"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        transform: 'translateX(-50%)',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.3s ease'
      }}
    >
      {renderText(text)}
    </div>
  );
};

export default Tooltip;
