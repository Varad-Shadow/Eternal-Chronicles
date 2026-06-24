import { create } from 'zustand';
import { questionPool } from '../data/questionPool';

// Meta definitions for categories used by the UI
export const CATEGORY_META = {
  Childhood: { label: 'Childhood & Memories', color: '#9CAF88' }, // Soft Sage
  Personality: { label: 'Personality & Emotions', color: '#6B7A8F' }, // Faded Indigo
  Dreams: { label: 'Dreams & Goals', color: '#C5A059' }, // Antique Gold
  Relationships: { label: 'Relationships', color: '#9CAF88' }, // Soft Sage
  Future: { label: 'Future Vision', color: '#6B7A8F' }, // Faded Indigo
};

// Shuffling Utility: Randomly selects 3 questions per category (15 total) and shuffles them.
const selectAndShuffleQuestions = (pool) => {
  // Group questions by category
  const grouped = pool.reduce((acc, q) => {
    if (!acc[q.category]) acc[q.category] = [];
    acc[q.category].push(q);
    return acc;
  }, {});

  let selected = [];
  
  // Select 2 random questions from each category
  Object.keys(grouped).forEach(category => {
    const questions = [...grouped[category]];
    // Shuffle the category questions
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    // Take first 2
    selected = selected.concat(questions.slice(0, 2));
  });

  // Fisher-Yates shuffle the final 10 selected questions so the category order is randomized per session
  for (let i = selected.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [selected[i], selected[j]] = [selected[j], selected[i]];
  }

  return selected;
};

// Exporting the store explicitly as a named export
export const useStoryStore = create((set, get) => ({
  // State
  questions: [],
  answers: {},
  currentStep: 0,
  authorName: '',
  isGenerating: false,
  generatedStory: null,

  // Actions
  setAuthorName: (name) => set({ authorName: name }),
  
  initializeQuestions: () => {
    // Select and shuffle 1 random question per category
    const sessionQuestions = selectAndShuffleQuestions(questionPool);
    set({ questions: sessionQuestions, currentStep: 0, answers: {} }); 
  },

  setAnswer: (id, text) => set((state) => ({
    answers: { ...state.answers, [id]: text }
  })),

  setCurrentStep: (step) => set({ currentStep: step }),
  
  setIsGenerating: (isGen) => set({ isGenerating: isGen }),
  
  setGeneratedStory: (story) => set({ generatedStory: story }),

  getAnswersByCategory: () => {
    const state = get();
    const grouped = {};
    
    state.questions.forEach(q => {
      if (!grouped[q.category]) {
        grouped[q.category] = [];
      }
      grouped[q.category].push({
        question: q.questionText,
        answer: state.answers[q.id] || ''
      });
    });
    
    return grouped;
  },

  resetStory: () => set({ 
    answers: {}, 
    currentStep: 0, 
    generatedStory: null, 
    authorName: '' 
  }),
}));
