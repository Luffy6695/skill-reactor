import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Award, Target, Zap } from 'lucide-react';

export default function ProgressTracker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress] = useState(68);
  const [animatedProgress, setAnimatedProgress] = useState(0);

  const quotes = [
    "Keep pushing forward — you're 68% closer to your goal!",
    "Every step counts. You're doing amazing!",
    "Your dedication is inspiring. Keep going!",
    "Progress, not perfection. You're on the right track!",
  ];

  const [currentQuote] = useState(quotes[0]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (animatedProgress < progress) {
        setAnimatedProgress((prev) => Math.min(prev + 1, progress));
      }
    }, 20);

    return () => clearTimeout(timer);
  }, [animatedProgress, progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 200;
    canvas.width = size;
    canvas.height = size;

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = 80;
    const lineWidth = 12;

    ctx.clearRect(0, 0, size, size);

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.1)';
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    const gradient = ctx.createLinearGradient(0, 0, size, size);
    gradient.addColorStop(0, '#3b82f6');
    gradient.addColorStop(0.5, '#8b5cf6');
    gradient.addColorStop(1, '#ec4899');

    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (2 * Math.PI * animatedProgress) / 100;

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.font = 'bold 36px sans-serif';
    ctx.fillStyle = '#8b5cf6';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${animatedProgress}%`, centerX, centerY);
  }, [animatedProgress]);

  const stats = [
    { icon: Target, label: 'Skills Completed', value: '24/35', color: 'from-blue-500 to-cyan-500' },
    { icon: Award, label: 'Certificates Earned', value: '8', color: 'from-purple-500 to-pink-500' },
    { icon: Zap, label: 'Current Streak', value: '12 days', color: 'from-amber-500 to-orange-500' },
    { icon: TrendingUp, label: 'Learning Hours', value: '156h', color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <section id="progress" className="py-24 px-6 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Your Progress
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Track your learning journey and celebrate your achievements
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-center">
            <div className="relative">
              <canvas ref={canvasRef} className="filter drop-shadow-2xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-xl animate-pulse" />
              </div>
            </div>

            <div className="mt-8 text-center max-w-md">
              <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Overall Completion
              </p>
              <p className="text-gray-600 dark:text-gray-400 italic">
                "{currentQuote}"
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-700 rounded-2xl p-6 border border-gray-200 dark:border-slate-600 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center text-white shadow-2xl">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Level Up?
          </h3>
          <p className="mb-6 text-blue-100 max-w-2xl mx-auto">
            You're making incredible progress! Complete 7 more skills to unlock your next achievement badge.
          </p>
          <button className="px-8 py-3 rounded-lg bg-white text-purple-600 font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105">
            View Next Milestone
          </button>
        </div>
      </div>
    </section>
  );
}
