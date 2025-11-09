import { Briefcase, GraduationCap, Rocket, Trophy } from 'lucide-react';

const milestones = [
  {
    icon: GraduationCap,
    title: 'Internship Ready',
    description: 'Build foundational skills and complete your first projects',
    progress: 100,
    status: 'completed',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: Briefcase,
    title: 'Industry Ready',
    description: 'Master professional tools and real-world development',
    progress: 68,
    status: 'in-progress',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    icon: Rocket,
    title: 'Advanced Developer',
    description: 'Build complex systems and lead technical projects',
    progress: 35,
    status: 'in-progress',
    color: 'from-purple-500 to-pink-600',
  },
  {
    icon: Trophy,
    title: 'Expert Level',
    description: 'Become a thought leader and contribute to the community',
    progress: 0,
    status: 'locked',
    color: 'from-amber-500 to-orange-600',
  },
];

export default function CareerGoals() {
  return (
    <section className="py-24 px-6 bg-gray-50 dark:bg-slate-800 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Career Milestones
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Track your journey from beginner to expert with clear career goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            const isCompleted = milestone.status === 'completed';
            const isLocked = milestone.status === 'locked';

            return (
              <div
                key={index}
                className={`relative bg-white dark:bg-slate-900 rounded-2xl p-8 border transition-all duration-300 ${
                  isLocked
                    ? 'border-gray-200 dark:border-slate-700 opacity-60'
                    : 'border-gray-200 dark:border-slate-700 hover:shadow-2xl hover:-translate-y-1'
                }`}
              >
                {isCompleted && (
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}

                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${milestone.color} flex items-center justify-center mb-6 ${
                  isLocked ? 'opacity-50' : ''
                }`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                  {milestone.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {milestone.description}
                </p>

                <div className="mb-2">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Progress
                    </span>
                    <span className={`text-sm font-bold ${
                      isCompleted
                        ? 'text-green-600'
                        : isLocked
                        ? 'text-gray-400'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'
                    }`}>
                      {milestone.progress}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${milestone.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${milestone.progress}%` }}
                    />
                  </div>
                </div>

                {!isLocked && (
                  <button className={`mt-4 px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                    isCompleted
                      ? 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300'
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg'
                  }`}>
                    {isCompleted ? 'Review Achievement' : 'View Details'}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-700 rounded-3xl p-12 border border-gray-200 dark:border-slate-600">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Trophy className="w-10 h-10 text-white" />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
              Your Career Analytics
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Based on your progress, you're on track to become industry-ready in approximately 4-6 months
            </p>

            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  156
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Skills Learned
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  24
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Projects Built
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  95%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Accuracy Rate
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
