import React, { useState, useEffect } from "react";

const BouncingDVD = () => {
  const [position, setPosition] = useState({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
  });
  const [velocity, setVelocity] = useState({ x: 3, y: 3 });
  const [color, setColor] = useState(getRandomColor());

  // DVD logo dimensions
  const logoWidth = 80;
  const logoHeight = 60;

  function getRandomColor() {
    return `rgb(
      ${Math.random() * 156 + 100},
      ${Math.random() * 156 + 100},
      ${Math.random() * 156 + 100}
    )`;
  }

  useEffect(() => {
    const moveFrame = () => {
      setPosition((prevPos) => {
        const newPos = {
          x: prevPos.x + velocity.x,
          y: prevPos.y + velocity.y,
        };

        let newVelocity = { ...velocity };
        let shouldChangeColor = false;

        // Check horizontal boundaries
        if (newPos.x + logoWidth >= window.innerWidth) {
          newPos.x = window.innerWidth - logoWidth;
          newVelocity.x = -velocity.x;
          shouldChangeColor = true;
        } else if (newPos.x <= 0) {
          newPos.x = 0;
          newVelocity.x = -velocity.x;
          shouldChangeColor = true;
        }

        // Check vertical boundaries
        if (newPos.y + logoHeight >= window.innerHeight) {
          newPos.y = window.innerHeight - logoHeight;
          newVelocity.y = -velocity.y;
          shouldChangeColor = true;
        } else if (newPos.y <= 0) {
          newPos.y = 0;
          newVelocity.y = -velocity.y;
          shouldChangeColor = true;
        }

        // Update velocity and color if needed
        if (shouldChangeColor) {
          setVelocity(newVelocity);
          setColor(getRandomColor());
        }

        return newPos;
      });
    };

    const animationId = setInterval(moveFrame, 1000 / 60); // 60 FPS

    return () => clearInterval(animationId);
  }, [velocity]);

  return (
    <div
      style={{
        position: "fixed",
        width: `${logoWidth}px`,
        height: `${logoHeight}px`,
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: "transform 0.016s linear",
      }}
    >
      <img
        src="/dvd-logo.png"
        alt="DVD Logo"
        style={{
          width: "100%",
          height: "100%",
          filter: `drop-shadow(0 0 10px ${color}) brightness(0) saturate(100%) invert(100%)`,
        }}
      />
    </div>
  );
};

export default BouncingDVD;
