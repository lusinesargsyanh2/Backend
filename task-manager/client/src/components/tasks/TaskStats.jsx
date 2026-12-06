import { useEffect, useState } from "react";

const AnimatedNumber = ({ value }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrame;
    const duration = 1000;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);

      setCount(Math.floor(value * progress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [value]);

  return count;
};

const TaskStats = ({ tasks }) => {
  const total = tasks.length;

  const pending = tasks.filter((task) => task.status === "pending").length;

  const completed = tasks.filter((task) => task.status === "completed").length;

  const stats = [
    { label: "Total Tasks", value: total },
    { label: "Pending", value: pending },
    { label: "Completed", value: completed },
  ];

  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">{stat.label}</p>

          <h3 className="mt-2 text-3xl font-bold text-gray-800">
            <AnimatedNumber value={stat.value} />
          </h3>
        </div>
      ))}
    </div>
  );
};

export default TaskStats;
