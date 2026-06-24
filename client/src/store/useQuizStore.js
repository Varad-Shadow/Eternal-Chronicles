import { create } from 'zustand';

const useQuizStore = create((set, get) => ({
  // ─── State ──────────────────────────────────────────────────────────────────
  questions: [],
  currentQuestionIndex: 0,
  answers: [],
  isLoading: false,
  error: null,
  results: null,
  isSubmitting: false,

  // ─── Actions ─────────────────────────────────────────────────────────────────

  /**
   * Fetch 10 random questions from the backend.
   * Uses a relative /api path so the Vite proxy handles routing — no CORS.
   */
  fetchQuestions: async () => {
    set({ isLoading: true, error: null, questions: [], currentQuestionIndex: 0, answers: [] });
    try {
      const response = await fetch('/api/assessment/start');
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || `Server returned ${response.status}`);
      }
      const data = await response.json();
      set({ questions: data });
    } catch (err) {
      set({ error: err.message || 'Failed to connect to the assessment engine.' });
      throw err; // Allow QuizCard to also react if needed
    } finally {
      set({ isLoading: false });
    }
  },

  /**
   * Record a single answer for the current question.
   */
  setAnswer: (questionId, selectedOptionIndex) => {
    set((state) => ({
      answers: [...state.answers, { questionId, selectedOptionIndex }],
    }));
  },

  /**
   * Advance the question pointer by 1.
   */
  nextQuestion: () => {
    set((state) => ({ currentQuestionIndex: state.currentQuestionIndex + 1 }));
  },

  /**
   * POST all answers to the backend and store the returned result object.
   * Uses relative /api path via Vite proxy.
   */
  submitAssessment: async () => {
    set({ isSubmitting: true, error: null });
    try {
      const response = await fetch('/api/assessment/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: get().answers }),
      });
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || `Submission failed with status ${response.status}`);
      }
      const data = await response.json();
      set({ results: data });
      return data;
    } catch (err) {
      set({ error: err.message || 'Submission failed.' });
      return null;
    } finally {
      set({ isSubmitting: false });
    }
  },

  /**
   * Reset the entire quiz back to its initial state (used by the Retake button).
   */
  resetQuiz: () => {
    set({
      questions: [],
      currentQuestionIndex: 0,
      answers: [],
      isLoading: false,
      error: null,
      results: null,
      isSubmitting: false,
    });
  },
}));

export default useQuizStore;
