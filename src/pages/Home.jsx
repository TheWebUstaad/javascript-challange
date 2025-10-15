import { Link } from 'react-router-dom';
import { allCategories } from '../data';
import { getCategoryProgress } from '../utils/localStorage';
import ProgressBar from '../components/ProgressBar';
import { ChevronRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            JavaScript Challenge Urdu 🇵🇰
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            JavaScript seekhiye apni zuban mein - Roman Urdu explanations ke sath step by step practice karein
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {allCategories.map((category) => {
            const progress = getCategoryProgress(category.id, category.topics);
            
            return (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="card p-6 hover:shadow-xl hover:scale-[1.02] transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-4xl">{category.icon}</span>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {category.name}
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {category.nameUrdu}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {category.description}
                    </p>
                  </div>
                  <ChevronRight className="text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors flex-shrink-0" />
                </div>

                {/* Topics Count */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {category.topics.slice(0, 3).map((topic) => (
                      <span
                        key={topic.id}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                      >
                        {topic.name}
                      </span>
                    ))}
                    {category.topics.length > 3 && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                        +{category.topics.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Progress */}
                <ProgressBar
                  completed={progress.completed}
                  total={progress.total}
                  percentage={progress.percentage}
                />
              </Link>
            );
          })}
        </div>

        {/* Features Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card p-6 text-center">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-gray-100">
              Step by Step Learning
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Beginner se advanced tak structured exercises
            </p>
          </div>
          
          <div className="card p-6 text-center">
            <div className="text-4xl mb-3">💻</div>
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-gray-100">
              Interactive Code Editor
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Browser mein hi code likhein aur test karein
            </p>
          </div>
          
          <div className="card p-6 text-center">
            <div className="text-4xl mb-3">📊</div>
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-gray-100">
              Progress Tracking
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Apni progress ko track karein aur motivated rahein
            </p>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center text-gray-600 dark:text-gray-400">
          <p>
            Inspired by{' '}
            <a
              href="https://www.jschallenger.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 dark:text-primary-400 hover:underline"
            >
              JSChallenger.com
            </a>
          </p>
          <p className="mt-2">
            Developed with ❤️ by <strong>Mentor Abdullah Waseem</strong> for Urdu learners
          </p>
        </div>
      </div>
    </div>
  );
}

