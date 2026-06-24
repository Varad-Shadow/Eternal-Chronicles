/**
 * ============================================================
 *  NovaSync — Big Five OCEAN Database Seed Script
 *  Run: node server/seed.js   (from project root)
 *  Or:  cd server && node seed.js
 * ============================================================
 *
 *  CRITICAL SCHEMA RULES (enforced by Mongoose validation):
 *  ─────────────────────────────────────────────────────────
 *  • traitCategory  → must be EXACTLY one of:
 *      'openness' | 'conscientiousness' | 'extraversion' |
 *      'agreeableness' | 'neuroticism'   (all lowercase)
 *
 *  • weightingDirection → 1 (positive) or -1 (reverse)
 *      Stored as metadata. Scoring uses option.value directly.
 *
 *  • options[].value encoding:
 *      Positive (+) questions: SD=1  D=2  N=3  A=4  SA=5
 *      Negative (-) questions: SD=5  D=4  N=3  A=2  SA=1
 *    The controller sums option.value — direction is baked in.
 * ============================================================
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Question from './models/Question.js';

dotenv.config();

// ─── Likert Scale Helpers ─────────────────────────────────────────────────────
const POS = [ // Positive / forward-scored
  { text: 'Strongly Disagree', value: 1 },
  { text: 'Disagree',          value: 2 },
  { text: 'Neutral',           value: 3 },
  { text: 'Agree',             value: 4 },
  { text: 'Strongly Agree',    value: 5 },
];

const NEG = [ // Negative / reverse-scored (direction baked into values)
  { text: 'Strongly Disagree', value: 5 },
  { text: 'Disagree',          value: 4 },
  { text: 'Neutral',           value: 3 },
  { text: 'Agree',             value: 2 },
  { text: 'Strongly Agree',    value: 1 },
];

// ─── 75-Question Seed Data (15 per trait) ────────────────────────────────────
// A pool of 75 ensures $sample { size: 10 } always has diverse selection.
const questions = [

  // ══════════════════════════════════════════════════════════════
  //  OPENNESS TO EXPERIENCE (15 questions)
  // ══════════════════════════════════════════════════════════════
  {
    questionText: 'I have a rich, complex inner life.',
    traitCategory: 'openness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I have difficulty understanding abstract ideas.',
    traitCategory: 'openness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I enjoy trying new and foreign foods.',
    traitCategory: 'openness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I avoid philosophical discussions.',
    traitCategory: 'openness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I am quick to understand complex concepts.',
    traitCategory: 'openness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I prefer strict routine over spontaneity.',
    traitCategory: 'openness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I am fascinated by art and literature.',
    traitCategory: 'openness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I rarely look for a deeper hidden meaning in things.',
    traitCategory: 'openness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I see beauty in things others might not notice.',
    traitCategory: 'openness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I prefer concrete facts over abstract theories.',
    traitCategory: 'openness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I am constantly full of new ideas.',
    traitCategory: 'openness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I am not interested in theoretical discussions.',
    traitCategory: 'openness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I enjoy challenging traditional ways of thinking.',
    traitCategory: 'openness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I believe things should be done the way they always have been.',
    traitCategory: 'openness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I frequently experience intense emotions when listening to music or seeing art.',
    traitCategory: 'openness',
    weightingDirection: 1,
    options: POS,
  },

  // ══════════════════════════════════════════════════════════════
  //  CONSCIENTIOUSNESS (15 questions)
  // ══════════════════════════════════════════════════════════════
  {
    questionText: 'I am almost always prepared.',
    traitCategory: 'conscientiousness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I frequently leave my belongings scattered around.',
    traitCategory: 'conscientiousness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I pay close attention to minor details.',
    traitCategory: 'conscientiousness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I tend to make a mess of things.',
    traitCategory: 'conscientiousness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I get chores and tasks done right away.',
    traitCategory: 'conscientiousness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I often forget to put things back in their proper place.',
    traitCategory: 'conscientiousness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I like order, structure, and predictability.',
    traitCategory: 'conscientiousness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I sometimes shirk my duties or responsibilities.',
    traitCategory: 'conscientiousness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I follow a strict personal schedule.',
    traitCategory: 'conscientiousness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I am highly exacting and precise in my work.',
    traitCategory: 'conscientiousness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I occasionally do things half-heartedly.',
    traitCategory: 'conscientiousness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I consider myself a perfectionist.',
    traitCategory: 'conscientiousness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I find it difficult to just get down to work.',
    traitCategory: 'conscientiousness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I am highly motivated to succeed and achieve my goals.',
    traitCategory: 'conscientiousness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I often waste my time on unproductive distractions.',
    traitCategory: 'conscientiousness',
    weightingDirection: -1,
    options: NEG,
  },

  // ══════════════════════════════════════════════════════════════
  //  EXTRAVERSION (15 questions)
  // ══════════════════════════════════════════════════════════════
  {
    questionText: 'I am usually the life of the party.',
    traitCategory: 'extraversion',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: "I don't talk a lot in group settings.",
    traitCategory: 'extraversion',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I feel highly comfortable around large groups of people.',
    traitCategory: 'extraversion',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I prefer to keep in the background during social events.',
    traitCategory: 'extraversion',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I am usually the one to start conversations.',
    traitCategory: 'extraversion',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I feel like I have little to say to new acquaintances.',
    traitCategory: 'extraversion',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I talk to a lot of different people at parties.',
    traitCategory: 'extraversion',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I strongly dislike drawing attention to myself.',
    traitCategory: 'extraversion',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: "I don't mind being the center of attention.",
    traitCategory: 'extraversion',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I am quiet and reserved around strangers.',
    traitCategory: 'extraversion',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I find it easy to influence and persuade others.',
    traitCategory: 'extraversion',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I prefer to spend my weekends entirely alone.',
    traitCategory: 'extraversion',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I am quick to take the lead in group settings.',
    traitCategory: 'extraversion',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I feel mentally drained after socializing for a long time.',
    traitCategory: 'extraversion',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I express my enthusiasm loudly and visibly.',
    traitCategory: 'extraversion',
    weightingDirection: 1,
    options: POS,
  },

  // ══════════════════════════════════════════════════════════════
  //  AGREEABLENESS (15 questions)
  // ══════════════════════════════════════════════════════════════
  {
    questionText: "I feel genuine concern for others' well-being.",
    traitCategory: 'agreeableness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: "I am highly interested in other people's lives.",
    traitCategory: 'agreeableness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I have occasionally insulted people when angry.',
    traitCategory: 'agreeableness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: "I deeply sympathize with others' feelings.",
    traitCategory: 'agreeableness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: "I am not particularly interested in other people's problems.",
    traitCategory: 'agreeableness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I have a soft heart and am easily moved.',
    traitCategory: 'agreeableness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I tend to hold onto grudges for a long time.',
    traitCategory: 'agreeableness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I regularly take time out of my day to help others.',
    traitCategory: 'agreeableness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I am told that I am hard to get to know.',
    traitCategory: 'agreeableness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: "I practically feel other people's emotions as my own.",
    traitCategory: 'agreeableness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I often suspect hidden motives in others.',
    traitCategory: 'agreeableness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I have a knack for making people feel at ease.',
    traitCategory: 'agreeableness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I tend to manipulate people to get my way.',
    traitCategory: 'agreeableness',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I believe most people have inherently good intentions.',
    traitCategory: 'agreeableness',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I can be extremely blunt or rude to people I disagree with.',
    traitCategory: 'agreeableness',
    weightingDirection: -1,
    options: NEG,
  },

  // ══════════════════════════════════════════════════════════════
  //  NEUROTICISM (15 questions)
  // ══════════════════════════════════════════════════════════════
  {
    questionText: 'I get stressed out very easily.',
    traitCategory: 'neuroticism',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I am relaxed most of the time.',
    traitCategory: 'neuroticism',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I frequently worry about things out of my control.',
    traitCategory: 'neuroticism',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I seldom feel blue or depressed.',
    traitCategory: 'neuroticism',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I am easily disturbed by unexpected events.',
    traitCategory: 'neuroticism',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I deal very well with high-stress situations.',
    traitCategory: 'neuroticism',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I get upset or angry easily.',
    traitCategory: 'neuroticism',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I rarely get irritated by minor inconveniences.',
    traitCategory: 'neuroticism',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'My mood changes very frequently throughout the day.',
    traitCategory: 'neuroticism',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I remain calm and collected under pressure.',
    traitCategory: 'neuroticism',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I experience intense, frequent mood swings.',
    traitCategory: 'neuroticism',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: "I don't let little negative things bother me.",
    traitCategory: 'neuroticism',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I often feel completely overwhelmed by my daily responsibilities.',
    traitCategory: 'neuroticism',
    weightingDirection: 1,
    options: POS,
  },
  {
    questionText: 'I consider myself emotionally stable and grounded.',
    traitCategory: 'neuroticism',
    weightingDirection: -1,
    options: NEG,
  },
  {
    questionText: 'I panic easily in emergency situations.',
    traitCategory: 'neuroticism',
    weightingDirection: 1,
    options: POS,
  },
];

// ─── Seed Execution ───────────────────────────────────────────────────────────
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/psych-assessment';

const seedDB = async () => {
  try {
    console.log('\n📡  Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log(`✅  Connected → ${MONGO_URI}`);

    // ── Clean slate ──────────────────────────────────────────────────────────
    const deleted = await Question.deleteMany({});
    console.log(`🗑️   Cleared ${deleted.deletedCount} existing question(s).`);

    // ── Validate count ───────────────────────────────────────────────────────
    console.log(`📝  Inserting ${questions.length} questions (15 per trait × 5 traits)...`);

    // ── Insert ───────────────────────────────────────────────────────────────
    const inserted = await Question.insertMany(questions, { ordered: true });
    console.log(`\n✅  Successfully seeded ${inserted.length} questions.\n`);

    // ── Verify by trait ──────────────────────────────────────────────────────
    const traits = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'];
    console.log('📊  Breakdown by trait:');
    for (const trait of traits) {
      const count = await Question.countDocuments({ traitCategory: trait });
      const label = trait.charAt(0).toUpperCase() + trait.slice(1).padEnd(17);
      console.log(`    ${label} → ${count} questions`);
    }

    const total = await Question.countDocuments();
    console.log(`\n🎯  Total in collection: ${total} questions`);
    console.log('🚀  Database is ready. You can now start the server.\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌  Seeding failed:');
    console.error('    Message :', error.message);

    // Surface Mongoose validation errors clearly
    if (error.name === 'ValidationError') {
      for (const [field, detail] of Object.entries(error.errors)) {
        console.error(`    Field   : ${field}`);
        console.error(`    Problem : ${detail.message}`);
      }
    }
    if (error.name === 'MongoBulkWriteError' && error.writeErrors) {
      error.writeErrors.forEach((we, i) => {
        console.error(`    Write error [${i}]: ${we.errmsg}`);
      });
    }

    process.exit(1);
  }
};

seedDB();
