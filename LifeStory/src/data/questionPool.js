import { rawQuestionsText } from './rawText';

function parseQuestions(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l);
  const questions = [];
  let currentCategory = '';
  let currentQuestion = null;

  for (const line of lines) {
    if (line.startsWith('Chapter ')) {
      // Extract category name
      // e.g. "Chapter 1: Childhood" -> "Childhood"
      currentCategory = line.split(':')[1].trim();
      continue;
    }

    // Match question line like "1. What is your earliest..."
    const qMatch = line.match(/^(\d+)\.\s+(.*)/);
    if (qMatch) {
      if (currentQuestion) {
        questions.push(currentQuestion);
      }
      currentQuestion = {
        id: `q_${qMatch[1]}`,
        category: currentCategory,
        questionText: qMatch[2],
        options: []
      };
      continue;
    }

    // Match options like "A) Watching dust motes..."
    const optMatch = line.match(/^[A-D]\)\s+(.*)/);
    if (optMatch && currentQuestion) {
      currentQuestion.options.push(optMatch[1]);
    }
  }

  if (currentQuestion) {
    questions.push(currentQuestion);
  }

  return questions;
}

export const questionPool = parseQuestions(rawQuestionsText);
