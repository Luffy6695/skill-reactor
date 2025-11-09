import { Code, Database, Brain, Palette, TrendingUp, Shield } from 'lucide-react';

const paths = [
  {
    icon: Code,
    title: 'Full Stack Developer',
    description: 'Master front-end and back-end development',
    progress: 65,
    duration: '6-8 months',
    level: 'Intermediate',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Brain,
    title: 'AI Engineer',
    description: 'Build intelligent systems and ML models',
    progress: 45,
    duration: '8-10 months',
    level: 'Advanced',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Database,
    title: 'Data Scientist',
    description: 'Analyze data and extract insights',
    progress: 80,
    duration: '5-7 months',
    level: 'Intermediate',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Shield,
    title: 'Cybersecurity Expert',
    description: 'Protect systems and secure networks',
    progress: 30,
    duration: '7-9 months',
    level: 'Advanced',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: Palette,
    title: 'UI/UX Designer',
    description: 'Create beautiful user experiences',
    progress: 55,
    duration: '4-6 months',
    level: 'Beginner',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: TrendingUp,
    title: 'Product Manager',
    description: 'Lead product strategy and development',
    progress: 40,
    duration: '6-8 months',
    level: 'Intermediate',
    color: 'from-amber-500 to-yellow-500',
  },
];

export default function LearningPaths() {
  return (
    <section id="paths" className="py-24 px-6 bg-gray-50 dark:bg-slate-800 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Choose Your Path
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Select from our curated learning paths designed to take you from beginner to professional
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paths.map((path, index) => {
            const Icon = path.icon;
            return (
              <div
                key={index}
                className="group relative bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-slate-700 overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${path.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${path.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {path.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {path.description}
                </p>

                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300">
                    {path.level}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    {path.duration}
                  </span>
                </div>

                <div className="mb-2">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Progress
                    </span>
                    <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {path.progress}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${path.color} rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: `${path.progress}%` }}
                    />
                  </div>
                </div>

                <button className={`w-full mt-4 px-4 py-2 rounded-lg bg-gradient-to-r ${path.color} text-white font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 hover:shadow-lg`}>
                  Continue Learning
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
