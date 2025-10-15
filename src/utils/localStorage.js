// LocalStorage utility functions for progress tracking

const STORAGE_KEY = 'jsChallenger_progress';

export const getProgress = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return {};
  }
};

export const saveProgress = (categoryId, topicId, exerciseId, data) => {
  try {
    const progress = getProgress();
    
    if (!progress[categoryId]) {
      progress[categoryId] = {};
    }
    if (!progress[categoryId][topicId]) {
      progress[categoryId][topicId] = {};
    }
    
    progress[categoryId][topicId][exerciseId] = {
      ...progress[categoryId][topicId][exerciseId],
      ...data,
      lastUpdated: new Date().toISOString(),
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

export const getExerciseProgress = (categoryId, topicId, exerciseId) => {
  const progress = getProgress();
  return progress[categoryId]?.[topicId]?.[exerciseId] || null;
};

export const isExerciseCompleted = (categoryId, topicId, exerciseId) => {
  const exerciseData = getExerciseProgress(categoryId, topicId, exerciseId);
  return exerciseData?.completed === true;
};

export const getTopicProgress = (categoryId, topicId, totalExercises) => {
  const progress = getProgress();
  const topicData = progress[categoryId]?.[topicId] || {};
  const completed = Object.values(topicData).filter(ex => ex.completed).length;
  return {
    completed,
    total: totalExercises,
    percentage: totalExercises > 0 ? Math.round((completed / totalExercises) * 100) : 0,
  };
};

export const getCategoryProgress = (categoryId, topics) => {
  let totalExercises = 0;
  let completedExercises = 0;
  
  topics.forEach(topic => {
    totalExercises += topic.exercises.length;
    const topicProgress = getTopicProgress(categoryId, topic.id, topic.exercises.length);
    completedExercises += topicProgress.completed;
  });
  
  return {
    completed: completedExercises,
    total: totalExercises,
    percentage: totalExercises > 0 ? Math.round((completedExercises / totalExercises) * 100) : 0,
  };
};

export const getAllProgress = (categories) => {
  let totalExercises = 0;
  let completedExercises = 0;
  
  categories.forEach(category => {
    const categoryProgress = getCategoryProgress(category.id, category.topics);
    totalExercises += categoryProgress.total;
    completedExercises += categoryProgress.completed;
  });
  
  return {
    completed: completedExercises,
    total: totalExercises,
    percentage: totalExercises > 0 ? Math.round((completedExercises / totalExercises) * 100) : 0,
  };
};

export const clearAllProgress = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
};

