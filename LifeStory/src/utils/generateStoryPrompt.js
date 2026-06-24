/**
 * Builds the strict system prompt for the AI to generate the user's Life Story.
 * @param {string} userName - The name of the protagonist.
 * @param {string[]} selectedAnswers - An array of first-person narrative sentences selected by the user.
 * @returns {string} The formatted AI prompt.
 */
export const buildAiPrompt = (userName, selectedAnswers) => {
  if (!selectedAnswers || selectedAnswers.length === 0) {
    throw new Error('No selected answers provided to build the AI prompt.');
  }

  // Format the answers by placing each on a new line with brackets, as requested
  const formattedAnswers = selectedAnswers
    .map((answer) => `[${answer}]`)
    .join('\n\n');

  // Fallback if the user didn't provide a name
  const protagonistName = userName && userName.trim() !== '' ? userName : 'the protagonist';

  // Construct the prompt string exactly as requested
  const systemPrompt = `You are an expert biographer and magical storyteller. Write a 5-chapter life story about a protagonist named ${protagonistName}.

Use the following facts and traits, which the user selected about their own life, as the absolute foundation of the narrative:

${formattedAnswers}

Do not list these facts. Weave them seamlessly into a beautiful, engaging storybook format. Divide the story with clear headings: Chapter 1: Childhood & Memories, Chapter 2: Personality & Emotions, Chapter 3: Dreams & Goals, Chapter 4: Relationships, Chapter 5: Future Vision. The tone should be warm, inspiring, and cinematic.`;

  return systemPrompt;
};
