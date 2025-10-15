import { useParams, Link, useNavigate } from 'react-router-dom';
import { allCategories } from '../data';
import { getTopicProgress, isExerciseCompleted } from '../utils/localStorage';
import ProgressBar from '../components/ProgressBar';
import ExerciseCard from '../components/ExerciseCard';
import { ChevronLeft, BookOpen } from 'lucide-react';
import { useState } from 'react';

export default function Category() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const category = allCategories.find(c => c.id === categoryId);
  const [selectedTopic, setSelectedTopic] = useState(category?.topics[0]?.id || null);

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Category Not Found
          </h1>
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const currentTopic = category.topics.find(t => t.id === selectedTopic);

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

        {/* Category Header */}
        <div className="card p-6 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-5xl">{category.icon}</span>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {category.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {category.nameUrdu}
              </p>
            </div>
          </div>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            {category.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Topics Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-4 sticky top-20">
              <h2 className="font-semibold text-lg mb-4 text-gray-900 dark:text-gray-100 flex items-center space-x-2">
                <BookOpen size={20} />
                <span>Topics</span>
              </h2>
              <div className="space-y-2">
                {category.topics.map((topic) => {
                  const progress = getTopicProgress(
                    category.id,
                    topic.id,
                    topic.exercises.length
                  );
                  const isActive = topic.id === selectedTopic;

                  return (
                    <button
                      key={topic.id}
                      onClick={() => setSelectedTopic(topic.id)}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        isActive
                          ? 'bg-primary-100 dark:bg-primary-900/30 border-2 border-primary-500'
                          : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      <div className="font-medium text-sm text-gray-900 dark:text-gray-100 mb-1">
                        {topic.name}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                        {topic.exercises.length} exercises
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                        <div
                          className="bg-primary-600 h-1.5 rounded-full transition-all"
                          style={{ width: `${progress.percentage}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Exercises List */}
          <div className="lg:col-span-3">
            {currentTopic && (
              <>
                <div className="card p-6 mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    {currentTopic.name}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {currentTopic.description}
                  </p>
                  <ProgressBar
                    {...getTopicProgress(
                      category.id,
                      currentTopic.id,
                      currentTopic.exercises.length
                    )}
                  />
                </div>

                <div className="space-y-3">
                  {currentTopic.exercises.map((exercise) => (
                    <ExerciseCard
                      key={exercise.id}
                      exercise={exercise}
                      categoryId={category.id}
                      topicId={currentTopic.id}
                      isCompleted={isExerciseCompleted(
                        category.id,
                        currentTopic.id,
                        exercise.id
                      )}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

