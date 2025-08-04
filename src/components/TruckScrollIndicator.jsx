import React, { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { useTruckScroll } from "../utils/truckScroll";

const TruckScrollIndicator = () => {
  const scrollProgress = useTruckScroll();
  const [isDragging, setIsDragging] = useState(false);
  const [mouseProgress, setMouseProgress] = useState(0);
  const containerRef = useRef(null);
  const lastScrollTimeRef = useRef(0);

  const currentProgress = isDragging ? mouseProgress : scrollProgress;

  const handleDragStart = () => {
    setIsDragging(true);
    document.body.style.userSelect = "none";
    document.body.style.webkitUserSelect = "none";
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    document.body.style.userSelect = "";
    document.body.style.webkitUserSelect = "";
  };

  const throttledScroll = useCallback((targetPosition) => {
    const now = Date.now();
    if (now - lastScrollTimeRef.current > 16) {
      window.scrollTo({
        top: targetPosition,
        behavior: "auto",
      });
      lastScrollTimeRef.current = now;
    }
  }, []);

  const handleDrag = useCallback(
    (event, info) => {
      if (!containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const containerWidth = containerRect.width;
      const mouseX = event.clientX || info.point.x;
      const relativeX = mouseX - containerRect.left;
      const newProgress = Math.min(
        Math.max((relativeX / containerWidth) * 100, 0),
        100
      );

      setMouseProgress(newProgress);

      const maxScrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const targetScrollPosition = (newProgress / 100) * maxScrollHeight;
      throttledScroll(targetScrollPosition);
    },
    [throttledScroll]
  );

  const handleMouseMove = useCallback(
    (e) => {
      if (!isDragging || !containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const containerWidth = containerRect.width;
      const relativeX = e.clientX - containerRect.left;
      const newProgress = Math.min(
        Math.max((relativeX / containerWidth) * 100, 0),
        100
      );

      setMouseProgress(newProgress);

      const maxScrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const targetScrollPosition = (newProgress / 100) * maxScrollHeight;
      throttledScroll(targetScrollPosition);
    },
    [isDragging, throttledScroll]
  );

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleDragEnd);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleDragEnd);
    };
  }, [isDragging, handleMouseMove]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-0 left-0 w-full h-12 pointer-events-none z-50"
    >
      {/* Road/Track Base - Made thicker */}
      <div className="absolute bottom-0 w-full h-3 bg-gray-600">
        <div
          className="absolute bottom-0 left-0 h-full bg-gradient-to-r from-theme-primary via-theme-accent to-theme-success"
          style={{ width: `${currentProgress}%` }}
        />

        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-yellow-300 transform -translate-y-1/2 opacity-80">
          <div className="flex justify-evenly h-full">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="w-8 h-full bg-white"
                style={{
                  clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Truck - Completely grounded with no bounce */}
      <motion.div
        className="absolute bottom-0 w-50 h-20 flex items-end justify-center pointer-events-auto cursor-grab active:cursor-grabbing"
        style={{
          left: `${currentProgress}%`,
          transform: "translateX(-50%) translateY(1px)", // Slight adjustment to sit perfectly on road
        }}
        animate={{}}
        onMouseDown={handleDragStart}
        whileDrag={{ scale: 1.02, zIndex: 100 }} // Only slight scale change when dragging
        drag={false}
      >
        <img
          src="/images/truck.png"
          alt="Delivery Truck"
          className="w-full h-full object-contain"
          style={{ pointerEvents: "none" }}
        />

        {/* Smoke effect only when dragging */}
        {isDragging && (
          <motion.div
            className="absolute top-0 left-0 w-3 h-3 bg-gray-400 rounded-full opacity-70"
            animate={{
              scale: [0, 1.2, 0],
              y: [0, -15, -30],
              x: [-8, -15, -22],
              opacity: [0.7, 0.3, 0],
            }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeOut" }}
          />
        )}

        {/* Drag indicator */}
        {isDragging && (
          <motion.div
            className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-theme-primary text-white px-3 py-1 rounded-lg text-xs font-medium shadow-lg pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Drag to navigate
          </motion.div>
        )}
      </motion.div>

      {/* Dust effect when dragging - positioned right at the wheels */}
      {isDragging && (
        <motion.div
          className="absolute bottom-0 w-1.5 h-1.5 bg-yellow-700 rounded-full opacity-60"
          style={{ left: `calc(${currentProgress}% - 30px)` }}
          animate={{
            scale: [0, 1.2, 0],
            opacity: [0.6, 0.3, 0],
          }}
          transition={{ duration: 0.4, repeat: Infinity, ease: "easeOut" }}
        />
      )}
    </div>
  );
};

export default TruckScrollIndicator;
