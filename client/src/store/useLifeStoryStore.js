import { create } from 'zustand';
import { chapters } from '../data/questions';

function shuffle(array) {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export const useLifeStoryStore = create((set, get) => ({
  questions: [],
  answers: {}, // map of questionIndex -> option object { text, archetype }
  currentQuestionIndex: 0,
  storyGenerated: false,
  generatedStory: null,
  isGenerating: false,

  startSession: () => {
    // Select 1 random question from each of the 10 chapters to keep chronological flow 1 to 10
    const selectedQuestions = chapters.map(chapter => {
      const q = shuffle(chapter.questions)[0];
      return {
        ...q,
        chapterTitle: chapter.title,
        options: shuffle(q.options)
      };
    });

    set({
      questions: selectedQuestions,
      answers: {},
      currentQuestionIndex: 0,
      storyGenerated: false,
      generatedStory: null,
      isGenerating: false
    });
  },

  setAnswer: (index, option) => set((state) => ({
    answers: { ...state.answers, [index]: option }
  })),

  nextQuestion: () => set((state) => ({
    currentQuestionIndex: Math.min(state.currentQuestionIndex + 1, state.questions.length - 1)
  })),

  prevQuestion: () => set((state) => ({
    currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0)
  })),

  generateStory: async () => {
    set({ isGenerating: true });
    const { questions, answers } = get();

    // 1. Tally Archetypes
    const archetypeTally = { Creator: 0, Explorer: 0, Architect: 0, Empath: 0 };
    Object.values(answers).forEach(ans => {
      if (ans && archetypeTally[ans.archetype] !== undefined) {
        archetypeTally[ans.archetype]++;
      }
    });

    const dominantArchetype = Object.keys(archetypeTally).reduce((a, b) => archetypeTally[a] > archetypeTally[b] ? a : b);

    // 2. Format User Data for Prompt
    let promptData = `Core Archetype: ${dominantArchetype}\n\nThe Answers:\n`;
    questions.forEach((q, i) => {
      promptData += `[${q.text}] -> [${answers[i]?.text || 'No answer'}]\n`;
    });

    console.log("Master Prompt sent to AI:\n", promptData);

    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Simulate AI response based on archetype
    let title = "The Chronicles of a Life Well Lived";
    if (dominantArchetype === 'Creator') title = "The Architecture of Dreams";
    if (dominantArchetype === 'Explorer') title = "The Unmapped Territory";
    if (dominantArchetype === 'Architect') title = "The Elegant Solution";
    if (dominantArchetype === 'Empath') title = "The Tapestry of Us";

    const storyHtml = `
      <section>
        <h2>I. Foundations & Early Memories</h2>
        <p>Every great story begins with a singular spark. For you, the earliest fragment of memory remains: "${answers[0]?.text || ''}". This initial imprint served as the foundation of your ${dominantArchetype} spirit. As you grew and expanded your imagination, you found that "${answers[1]?.text || ''}", laying the groundwork for the unique perspective you would eventually bring to the world.</p>
      </section>

      <section>
        <h2>II. Coming of Age & The Inner Self</h2>
        <p>The journey to independence was marked by defining moments. Looking back, you can see how your teenage years were characterized by "${answers[2]?.text || ''}". As your personality continued to mature, your internal world grew richer. When faced with your own quiet moments, your instinctive response is to "${answers[3]?.text || ''}", revealing the profound depths of your character.</p>
      </section>

      <section>
        <h2>III. Passions & The Great Unknown</h2>
        <p>A life is shaped by what it relentlessly pursues. Your true passions are evident in the fact that you dream of "${answers[4]?.text || ''}". But passion alone isn't enough; it requires the courage to face the unknown. You have proven this by showing that your ultimate frontier involves "${answers[5]?.text || ''}", proving you are never truly stagnant.</p>
      </section>

      <section>
        <h2>IV. Connection & Resilience</h2>
        <p>No story is complete without the cast of characters who walk alongside the protagonist. You demonstrate your care for those around you by "${answers[6]?.text || ''}". And when the inevitable storms of life arrive, your resilience shines through in how you approach challenges, notably by "${answers[7]?.text || ''}".</p>
      </section>

      <section>
        <h2>V. Philosophy & Legacy</h2>
        <p>As you reflect on the philosophical truths you've gathered, one resonant lesson stands out: "${answers[8]?.text || ''}". This wisdom will carry you forward as you continue to build your legacy. Ultimately, when you look toward the future and the mark you will leave behind, your vision is defined by: "${answers[9]?.text || ''}".</p>
      </section>
    `;

    const story = {
      title,
      archetype: dominantArchetype,
      tally: archetypeTally,
      htmlContent: storyHtml
    };

    set({ generatedStory: story, storyGenerated: true, isGenerating: false });
  }
}));
