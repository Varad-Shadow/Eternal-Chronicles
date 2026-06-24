// ─── generateStory.js ──────────────────────────────────────────────────────────
// Builds an AI prompt and calls OpenAI (GPT-4o / GPT-3.5-turbo).
// Falls back to a rich template generator when no API key is set.
// ──────────────────────────────────────────────────────────────────────────────

// Set your key in .env as VITE_OPENAI_API_KEY=sk-...
const API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';

// ─── Build the master prompt ──────────────────────────────────────────────────
function buildPrompt(authorName, groupedAnswers) {
  const name = authorName?.trim() || 'the narrator';

  const formatSection = (label, qa) =>
    qa
      .map((item) => `  Q: ${item.question}\n  A: ${item.answer || '(no answer given)'}`)
      .join('\n\n');

  return `You are a gifted, warm, and poetic biographer. Your task is to write a rich, deeply personal, and beautifully narrated life story for ${name}.

Use the answers below as your primary source material. Expand every answer into vivid, detailed prose — include sensory details, emotions, inner monologue, and descriptive scenes. Write as though telling a beloved story to someone who cares deeply. The total output should be 2,000 to 2,500 words.

IMPORTANT STRUCTURE: You MUST output exactly 5 sections separated by the exact headings below. Do not add any other headings or sections.

===CHILDHOOD & MEMORIES===
===PERSONALITY & EMOTIONS===
===DREAMS & GOALS===
===RELATIONSHIPS===
===FUTURE VISION===

SOURCE MATERIAL:

CHAPTER 1 — CHILDHOOD & MEMORIES:
${formatSection('Childhood & Memories', groupedAnswers['Childhood'] || [])}

CHAPTER 2 — PERSONALITY & EMOTIONS:
${formatSection('Personality & Emotions', groupedAnswers['Personality'] || [])}

CHAPTER 3 — DREAMS & GOALS:
${formatSection('Dreams & Goals', groupedAnswers['Dreams'] || [])}

CHAPTER 4 — RELATIONSHIPS:
${formatSection('Relationships', groupedAnswers['Relationships'] || [])}

CHAPTER 5 — FUTURE VISION:
${formatSection('Future Vision', groupedAnswers['Future'] || [])}

Writing guidelines:
- Write in warm, literary third-person or intimate first-person (choose whichever feels more personal).
- Begin each section with a beautiful, evocative opening sentence.
- Use rich metaphors, gentle humour, and emotional depth.
- Each section should be 4–6 substantial paragraphs (350–500 words each).
- Make every detail from the answers feel meaningful and celebrated.
- End the FUTURE VISION section with an uplifting, hopeful closing paragraph.
`;
}

// ─── Parse the AI response into 5 sections ───────────────────────────────────
function parseAIResponse(text) {
  const sections = {
    Childhood: '',
    Personality:   '',
    Dreams:    '',
    Relationships: '',
    Future:    '',
  };

  const patterns = [
    { key: 'Childhood', marker: '===CHILDHOOD & MEMORIES===' },
    { key: 'Personality',   marker: '===PERSONALITY & EMOTIONS===' },
    { key: 'Dreams',    marker: '===DREAMS & GOALS===' },
    { key: 'Relationships', marker: '===RELATIONSHIPS===' },
    { key: 'Future',    marker: '===FUTURE VISION===' },
  ];

  for (let i = 0; i < patterns.length; i++) {
    const start = text.indexOf(patterns[i].marker);
    if (start === -1) continue;
    const contentStart = start + patterns[i].marker.length;
    const end = i < patterns.length - 1 ? text.indexOf(patterns[i + 1].marker) : text.length;
    sections[patterns[i].key] = text.slice(contentStart, end === -1 ? undefined : end).trim();
  }

  return sections;
}

// ─── OpenAI API Call ──────────────────────────────────────────────────────────
async function callOpenAI(prompt) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method:  'POST',
    headers: {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model:       'gpt-4o-mini',
      max_tokens:  3500,
      temperature: 0.82,
      messages: [
        {
          role:    'system',
          content: 'You are a warm, poetic biographer who writes emotionally rich, detailed life stories.',
        },
        {
          role:    'user',
          content: prompt,
        },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `OpenAI API error: ${res.status}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

// ─── Template Fallback Generator ─────────────────────────────────────────────
// Produces rich, personalised prose without an API key by weaving answers dynamically.
function buildFallbackStory(authorName, groupedAnswers) {
  const name = authorName?.trim() || 'Our storyteller';

  const generateParagraphs = (categoryName, introText) => {
    const items = groupedAnswers[categoryName] || [];
    if (items.length === 0) return introText + "\n\nThe memory remains quiet here, a blank page waiting for ink.";
    
    let content = introText + "\n\n";
    items.forEach((item, i) => {
      // Dynamic transitional phrases
      const transitions = [
        "It is fascinating to reflect on how ",
        "When considering the deeper meaning of life, we find that ",
        "One cannot ignore the profound truth that ",
        "There is a certain magic in the realization that ",
      ];
      const trans = transitions[Math.floor(Math.random() * transitions.length)];
      
      const answer = item.answer?.trim() || 'A quiet thought kept inside.';
      content += `${trans} regarding "${item.question.toLowerCase()}", ${name} felt deeply that: ${answer}.\n\n`;
    });
    return content.trim();
  };

  const Childhood = generateParagraphs('Childhood', `Every life begins with a single spark of memory — a flash of colour, a smell, a sound that stays long after everything else has faded. For ${name}, those early years were shaped by simple, golden joys and vivid discoveries.`);
  const Personality = generateParagraphs('Personality', `If you were to ask the people who know ${name} best how they would describe their inner world, you would find a complex and beautiful tapestry of emotions. There is a richness to their character that is unmistakably clear.`);
  const Dreams = generateParagraphs('Dreams', `Deep in the heart of ${name} lives a burning passion. Dreams like this do not arrive by accident. They are blueprints, pointing toward a longing that goes beyond the practical.`);
  const Relationships = generateParagraphs('Relationships', `Among everything that has shaped the life of ${name}, nothing has left a deeper mark than the connections made along the way. Love, in all its forms, has been a patient and insistent teacher.`);
  const Future = generateParagraphs('Future', `Looking forward, ${name} sees a path that is uniquely theirs. It is a vision shaped by everything that has come before. The legacy they hope to leave is already being built in the choices of today.`);

  return { Childhood, Personality, Dreams, Relationships, Future };
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export async function generateStory(authorName, groupedAnswers) {
  // Try AI if key is present
  if (API_KEY && API_KEY.startsWith('sk-')) {
    try {
      const prompt    = buildPrompt(authorName, groupedAnswers);
      const rawText   = await callOpenAI(prompt);
      const sections  = parseAIResponse(rawText);

      // Verify at least one section was parsed
      const hasContent = Object.values(sections).some((s) => s.length > 100);
      if (hasContent) return sections;

      // If parsing failed, fall through to fallback
      console.warn('AI response parsing failed — using template fallback.');
    } catch (err) {
      console.error('OpenAI call failed:', err.message, '— using template fallback.');
    }
  }

  // Template fallback (always works, no API needed)
  return buildFallbackStory(authorName, groupedAnswers);
}
