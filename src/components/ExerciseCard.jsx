import { Link } from 'react-router-dom';
import { CheckCircle, Circle } from 'lucide-react';

export default function ExerciseCard({ exercise, categoryId, topicId, isCompleted }) {
  return (
    <Link
      to={`/exercise/${categoryId}/${topicId}/${exercise.id}`}
      className="card p-4 hover:shadow-lg hover:scale-[1.02] transition-all duration-200 block"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            {isCompleted ? (
              <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
            ) : (
              <Circle className="text-gray-400 flex-shrink-0" size={20} />
            )}
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              {exercise.title}
            </h3>
          </div>
          
          <p className="text-sm text-gray-600 dark:text-gray-400 ml-7">
            {exercise.descriptionUrdu || exercise.description}
          </p>
        </div>
        
        <div className="ml-4 flex-shrink-0">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200">
            #{exercise.id}
          </span>
        </div>
      </div>
    </Link>
  );
}

