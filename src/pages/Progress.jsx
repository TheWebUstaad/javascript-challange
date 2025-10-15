import { Link, useNavigate } from 'react-router-dom';
import { allCategories } from '../data';
import { getAllProgress, getCategoryProgress, getTopicProgress, clearAllProgress } from '../utils/localStorage';
import ProgressBar from '../components/ProgressBar';
import { ChevronLeft, Trophy, Award, Target, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function Progress() {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  const overallProgress = getAllProgress(allCategories);

  const handleClearProgress = () => {
    if (clearAllProgress()) {
      setShowConfirm(false);
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-6 transition-colors"
        >
          <ChevronLeft size={20} />
          <span>Back to Home</span>
        </button>

        {/* Header */}
        <div className="card p-8 mb-8 text-center">
          <Trophy className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Your Progress
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Aapne kitna seekha hai, yahan dekhein
          </p>

          {/* Overall Progress */}
          <div className="max-w-2xl mx-auto">
            <ProgressBar
              completed={overallProgress.completed}
              total={overallProgress.total}
              percentage={overallProgress.percentage}
              showLabel={true}
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 max-w-3xl mx-auto">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <Target className="w-8 h-8 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {overallProgress.total}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Total Exercises
              </div>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <Award className="w-8 h-8 mx-auto mb-2 text-green-600 dark:text-green-400" />
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {overallProgress.completed}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Completed
              </div>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <Trophy className="w-8 h-8 mx-auto mb-2 text-purple-600 dark:text-purple-400" />
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                {overallProgress.percentage}%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Progress
              </div>
            </div>
          </div>
        </div>

        {/* Category Progress */}
        <div className="space-y-6">
          {allCategories.map((category) => {
            const categoryProgress = getCategoryProgress(category.id, category.topics);

            return (
              <div key={category.id} className="card p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-3xl">{category.icon}</span>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      {category.name}
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {category.nameUrdu}
                    </p>
                  </div>
                  <Link
                    to={`/category/${category.id}`}
                    className="btn-secondary text-sm"
                  >
                    View
                  </Link>
                </div>

                <ProgressBar
                  completed={categoryProgress.completed}
                  total={categoryProgress.total}
                  percentage={categoryProgress.percentage}
                />

                {/* Topics Breakdown */}
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {category.topics.map((topic) => {
                    const topicProgress = getTopicProgress(
                      category.id,
                      topic.id,
                      topic.exercises.length
                    );

                    return (
                      <div
                        key={topic.id}
                        className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                            {topic.name}
                          </span>
                          <span className="text-xs text-gray-600 dark:text-gray-400">
                            {topicProgress.completed}/{topicProgress.total}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full transition-all"
                            style={{ width: `${topicProgress.percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Clear Progress */}
        <div className="mt-8 card p-6 border-2 border-red-200 dark:border-red-800">
          <h3 className="font-semibold text-red-600 dark:text-red-400 mb-2">
            Danger Zone
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Saari progress delete karna hai? Ye action reverse nahi ho sakta.
          </p>
          
          {!showConfirm ? (
            <button
              onClick={() => setShowConfirm(true)}
              className="btn-secondary bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 flex items-center space-x-2"
            >
              <Trash2 size={18} />
              <span>Clear All Progress</span>
            </button>
          ) : (
            <div className="flex items-center space-x-3">
              <button
                onClick={handleClearProgress}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
              >
                Yes, Delete Everything
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

