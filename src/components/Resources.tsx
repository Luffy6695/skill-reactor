import { Star, Sparkles, Search } from 'lucide-react';
import { useState } from 'react';

const resources = [
  {
    title: 'Complete React Developer Course',
    platform: 'Udemy',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    students: '125K',
    duration: '40 hours',
    aiRecommended: true,
    category: 'Frontend',
  },
  {
    title: 'Machine Learning Specialization',
    platform: 'Coursera',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.9,
    students: '250K',
    duration: '3 months',
    aiRecommended: true,
    category: 'AI/ML',
  },
  {
    title: 'Node.js - The Complete Guide',
    platform: 'YouTube',
    image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.7,
    students: '89K',
    duration: '25 hours',
    aiRecommended: false,
    category: 'Backend',
  },
  {
    title: 'Full Stack Web Development',
    platform: 'freeCodeCamp',
    image: 'https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.9,
    students: '500K',
    duration: '300 hours',
    aiRecommended: true,
    category: 'Full Stack',
  },
  {
    title: 'Data Structures & Algorithms',
    platform: 'Coursera',
    image: 'https://images.pexels.com/photos/7187974/pexels-photo-7187974.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.6,
    students: '180K',
    duration: '6 weeks',
    aiRecommended: false,
    category: 'Computer Science',
  },
  {
    title: 'Advanced CSS and Sass',
    platform: 'Udemy',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    students: '95K',
    duration: '28 hours',
    aiRecommended: false,
    category: 'Frontend',
  },
];

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Frontend', 'Backend', 'Full Stack', 'AI/ML', 'Computer Science'];

  const filteredResources = resources.filter((resource) => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="resources" className="py-24 px-6 bg-gray-50 dark:bg-slate-800 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Curated Resources
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Hand-picked courses and materials from trusted platforms
          </p>
        </div>

        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for courses, tutorials, or topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:border-purple-500'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-slate-700"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={resource.image}
                  alt={resource.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {resource.aiRecommended && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-medium flex items-center space-x-1 shadow-lg">
                    <Sparkles className="w-3 h-3" />
                    <span>AI Pick</span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="text-sm text-purple-600 dark:text-purple-400 font-semibold mb-2">
                  {resource.platform}
                </div>
                <h3 className="text-lg font-bold mb-3 text-gray-900 dark:text-white line-clamp-2">
                  {resource.title}
                </h3>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {resource.rating}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      ({resource.students})
                    </span>
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {resource.duration}
                  </span>
                </div>

                <button className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 hover:shadow-lg">
                  View Resource
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
