import React, { useEffect, useState } from 'react';

const BackgroundBubbles: React.FC = () => {
  const [bubbles, setBubbles] = useState<Array<{ id: number; size: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    const generateBubbles = () => {
      const newBubbles = [];
      for (let i = 0; i < 8; i++) {
        newBubbles.push({
          id: i,
          size: Math.random() * 8 + 4, // 4-12px
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 8
        });
      }
      setBubbles(newBubbles);
    };

    generateBubbles();
  }, []);

  return (
    <div className="bubbles-container">
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="bubble"
          style={{
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            left: `${bubble.x}%`,
            top: `${bubble.y}%`,
            animationDelay: `${bubble.delay}s`
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundBubbles;