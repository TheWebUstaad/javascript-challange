import { useParams, useNavigate } from 'react-router-dom';
import { allCategories } from '../data';
import { saveProgress, getExerciseProgress } from '../utils/localStorage';
import Editor from '../components/Editor';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Exercise() {
  const { categoryId, topicId, exerciseId } = useParams();
  const navigate = useNavigate();
  const [isCompleted, setIsCompleted] = useState(false);

  const category = allCategories.find(c => c.id === categoryId);
  const topic = category?.topics.find(t => t.id === topicId);
  const exercise = topic?.exercises.find(e => e.id === parseInt(exerciseId));

  useEffect(() => {
    if (category && topic && exercise) {
      const progress = getExerciseProgress(categoryId, topicId, exercise.id);
      setIsCompleted(progress?.completed || false);
    }
  }, [categoryId, topicId, exercise?.id]);

  if (!category || !topic || !exercise) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Exercise Not Found
          </h1>
          <button onClick={() => navigate('/')} className="btn-primary">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const handleComplete = () => {
    saveProgress(categoryId, topicId, exercise.id, { completed: true });
    setIsCompleted(true);
  };

  const handleMarkComplete = () => {
    handleComplete();
  };

  const goToPrevious = () => {
    const currentIndex = topic.exercises.findIndex(e => e.id === exercise.id);
    if (currentIndex > 0) {
      const prevExercise = topic.exercises[currentIndex - 1];
      navigate(`/exercise/${categoryId}/${topicId}/${prevExercise.id}`);
    }
  };

  const goToNext = () => {
    const currentIndex = topic.exercises.findIndex(e => e.id === exercise.id);
    if (currentIndex < topic.exercises.length - 1) {
      const nextExercise = topic.exercises[currentIndex + 1];
      navigate(`/exercise/${categoryId}/${topicId}/${nextExercise.id}`);
    }
  };

  const currentIndex = topic.exercises.findIndex(e => e.id === exercise.id);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < topic.exercises.length - 1;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation */}
        <button
          onClick={() => navigate(`/category/${categoryId}`)}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-6 transition-colors"
        >
          <ChevronLeft size={20} />
          <span>Back to {category.name}</span>
        </button>

        {/* Exercise Header */}
        <div className="card p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200">
                  {topic.name}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                  #{exercise.id}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                {exercise.title}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                {exercise.titleUrdu}
              </p>
            </div>
            {isCompleted && (
              <CheckCircle className="text-green-500 flex-shrink-0" size={32} />
            )}
          </div>

          {/* Description */}
          <div className="space-y-3 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                Task:
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                {exercise.description}
              </p>
            </div>
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                Urdu Explanation:
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                {exercise.descriptionUrdu}
              </p>
            </div>
          </div>

          {/* Mark Complete Button */}
          {!isCompleted && (
            <div className="mt-4">
              <button
                onClick={handleMarkComplete}
                className="btn-primary flex items-center space-x-2"
              >
                <CheckCircle size={18} />
                <span>Mark as Complete</span>
              </button>
            </div>
          )}
        </div>

        {/* Editor */}
        <Editor exercise={exercise} onComplete={handleComplete} />

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={goToPrevious}
            disabled={!hasPrevious}
            className="btn-secondary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={18} />
            <span>Previous</span>
          </button>

          <button
            onClick={goToNext}
            disabled={!hasNext}
            className="btn-secondary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>Next</span>
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Exercise Counter */}
        <div className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
          Exercise {currentIndex + 1} of {topic.exercises.length}
        </div>
      </div>
    </div>
  );
}

