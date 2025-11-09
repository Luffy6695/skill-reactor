import { CheckCircle2, Circle, Lock } from 'lucide-react';
import { useState } from 'react';

const roadmapSteps = [
  {
    id: 1,
    title: 'HTML & CSS Basics',
    status: 'completed',
    topics: ['HTML5 Structure', 'CSS Styling', 'Responsive Design'],
  },
  {
    id: 2,
    title: 'JavaScript Fundamentals',
    status: 'completed',
    topics: ['Variables & Functions', 'DOM Manipulation', 'ES6+ Features'],
  },
  {
    id: 3,
    title: 'React Framework',
    status: 'in-progress',
    topics: ['Components & Props', 'Hooks & State', 'React Router'],
  },
  {
    id: 4,
    title: 'Backend with Node.js',
    status: 'locked',
    topics: ['Express.js', 'REST APIs', 'Database Integration'],
  },
  {
    id: 5,
    title: 'Advanced Full Stack',
    status: 'locked',
    topics: ['Authentication', 'Deployment', 'Testing'],
  },
];

export default function SkillRoadmap() {
  const [selectedStep, setSelectedStep] = useState(3);

  return (
    <section id="roadmap" className="py-24 px-6 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Your Learning Roadmap
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Follow your personalized path with clear milestones and structured learning
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform -translate-y-1/2" style={{ width: '90%', margin: '0 auto' }} />

          <div className="flex flex-col md:flex-row items-center justify-between relative space-y-8 md:space-y-0">
            {roadmapSteps.map((step, index) => {
              const isCompleted = step.status === 'completed';
              const isInProgress = step.status === 'in-progress';
              const isLocked = step.status === 'locked';

              return (
                <div
                  key={step.id}
                  className="flex flex-col items-center cursor-pointer group"
                  onClick={() => !isLocked && setSelectedStep(step.id)}
                >
                  <div
                    className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isCompleted
                        ? 'bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/50'
                        : isInProgress
                        ? 'bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50 animate-pulse'
                        : 'bg-gray-300 dark:bg-slate-700'
                    } ${!isLocked && 'group-hover:scale-110'}`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    ) : isInProgress ? (
                      <Circle className="w-10 h-10 text-white animate-spin" style={{ animationDuration: '3s' }} />
                    ) : (
                      <Lock className="w-10 h-10 text-gray-500" />
                    )}
                  </div>

                  <div className="mt-4 text-center">
                    <div className={`font-semibold ${
                      isLocked ? 'text-gray-400 dark:text-gray-600' : 'text-gray-900 dark:text-white'
                    }`}>
                      Step {step.id}
                    </div>
                    <div className={`text-sm mt-1 ${
                      isLocked ? 'text-gray-400 dark:text-gray-600' : 'text-gray-600 dark:text-gray-400'
                    }`}>
                      {step.title}
                    </div>
                  </div>

                  {index < roadmapSteps.length - 1 && (
                    <div className="md:hidden w-1 h-16 bg-gradient-to-b from-blue-500 to-purple-500 mt-4" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          {roadmapSteps.map((step) => (
            <div
              key={step.id}
              className={`transition-all duration-500 ${
                selectedStep === step.id
                  ? 'opacity-100 max-h-96'
                  : 'opacity-0 max-h-0 overflow-hidden'
              }`}
            >
              {selectedStep === step.id && (
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-700 rounded-2xl p-8 border border-gray-200 dark:border-slate-600">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                    {step.title}
                  </h3>
                  <div className="mb-6">
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                      step.status === 'completed'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : step.status === 'in-progress'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                    }`}>
                      {step.status === 'completed' ? 'Completed' : step.status === 'in-progress' ? 'In Progress' : 'Locked'}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
                      Key Topics:
                    </h4>
                    <div className="grid gap-3">
                      {step.topics.map((topic, i) => (
                        <div
                          key={i}
                          className="flex items-center space-x-3 bg-white dark:bg-slate-800 rounded-lg p-3"
                        >
                          <CheckCircle2 className="w-5 h-5 text-purple-600" />
                          <span className="text-gray-700 dark:text-gray-300">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {step.status !== 'locked' && (
                    <button className="mt-6 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105">
                      {step.status === 'completed' ? 'Review Content' : 'Continue Learning'}
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
