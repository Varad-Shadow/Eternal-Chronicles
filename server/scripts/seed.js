import mongoose from 'mongoose';
import Question from '../models/Question.js';
import dotenv from 'dotenv';

dotenv.config();

// The raw text data provided by the user
const rawData = `
1. Openness to Experience (O)
I have a rich, complex inner life. (+O)
I have difficulty understanding abstract ideas. (-O)
I enjoy trying new and foreign foods. (+O)
I avoid philosophical discussions. (-O)
I am quick to understand complex concepts. (+O)
I prefer strict routine over spontaneity. (-O)
I am fascinated by art and literature. (+O)
I rarely look for a deeper hidden meaning in things. (-O)
I see beauty in things others might not notice. (+O)
I prefer concrete facts over abstract theories. (-O)
I am constantly full of new ideas. (+O)
I am not interested in theoretical discussions. (-O)
I enjoy challenging traditional ways of thinking. (+O)
I believe things should be done the way they always have been. (-O)
I frequently experience intense emotions when listening to music or seeing art. (+O)

2. Conscientiousness (C)
I am almost always prepared. (+C)
I frequently leave my belongings scattered around. (-C)
I pay close attention to minor details. (+C)
I tend to make a mess of things. (-C)
I get chores and tasks done right away. (+C)
I often forget to put things back in their proper place. (-C)
I like order, structure, and predictability. (+C)
I sometimes shirk my duties or responsibilities. (-C)
I follow a strict personal schedule. (+C)
I am highly exacting and precise in my work. (+C)
I occasionally do things half-heartedly. (-C)
I consider myself a perfectionist. (+C)
I find it difficult to just get down to work. (-C)
I am highly motivated to succeed and achieve my goals. (+C)
I often waste my time on unproductive distractions. (-C)

3. Extraversion (E)
I am usually the life of the party. (+E)
I don't talk a lot in group settings. (-E)
I feel highly comfortable around large groups of people. (+E)
I prefer to keep in the background during social events. (-E)
I am usually the one to start conversations. (+E)
I feel like I have little to say to new acquaintances. (-E)
I talk to a lot of different people at parties. (+E)
I strongly dislike drawing attention to myself. (-E)
I don't mind being the center of attention. (+E)
I am quiet and reserved around strangers. (-E)
I find it easy to influence and persuade others. (+E)
I prefer to spend my weekends entirely alone. (-E)
I am quick to take the lead in group settings. (+E)
I feel mentally drained after socializing for a long time. (-E)
I express my enthusiasm loudly and visibly. (+E)

4. Agreeableness (A)
I feel genuine concern for others' well-being. (+A)
I am highly interested in other people's lives. (+A)
I have occasionally insulted people when angry. (-A)
I deeply sympathize with others' feelings. (+A)
I am not particularly interested in other people's problems. (-A)
I have a soft heart and am easily moved. (+A)
I tend to hold onto grudges for a long time. (-A)
I regularly take time out of my day to help others. (+A)
I am told that I am hard to get to know. (-A)
I practically feel other people's emotions as my own. (+A)
I often suspect hidden motives in others. (-A)
I have a knack for making people feel at ease. (+A)
I tend to manipulate people to get my way. (-A)
I believe most people have inherently good intentions. (+A)
I can be extremely blunt or rude to people I disagree with. (-A)

5. Neuroticism (N)
I get stressed out very easily. (+N)
I am relaxed most of the time. (-N)
I frequently worry about things out of my control. (+N)
I seldom feel blue or depressed. (-N)
I am easily disturbed by unexpected events. (+N)
I deal very well with high-stress situations. (-N)
I get upset or angry easily. (+N)
I rarely get irritated by minor inconveniences. (-N)
My mood changes very frequently throughout the day. (+N)
I remain calm and collected under pressure. (-N)
I experience intense, frequent mood swings. (+N)
I don't let little negative things bother me. (-N)
I often feel completely overwhelmed by my daily responsibilities. (+N)
I consider myself emotionally stable and grounded. (-N)
I panic easily in emergency situations. (+N)
`;

const parseData = () => {
  const lines = rawData.trim().split('\n').filter(line => line.trim() !== '');
  const questions = [];
  let currentCategory = '';

  const traitMap = {
    'O': 'openness',
    'C': 'conscientiousness',
    'E': 'extraversion',
    'A': 'agreeableness',
    'N': 'neuroticism'
  };

  for (const line of lines) {
    if (line.match(/^\d+\./)) {
      const match = line.match(/\(([OCEAN])\)/);
      if (match) {
        currentCategory = traitMap[match[1]];
      }
    } else {
      const match = line.match(/(.*?)\s+\(([+-])[OCEAN]\)/);
      if (match) {
        const questionText = match[1].trim();
        const direction = match[2] === '+' ? 1 : -1;
        
        // Build Likert Scale based on weighting direction
        const options = [
          { text: "Strongly Disagree", value: direction === 1 ? 1 : 5 },
          { text: "Disagree", value: direction === 1 ? 2 : 4 },
          { text: "Neutral", value: 3 },
          { text: "Agree", value: direction === 1 ? 4 : 2 },
          { text: "Strongly Agree", value: direction === 1 ? 5 : 1 }
        ];

        questions.push({
          questionText,
          traitCategory: currentCategory,
          weightingDirection: direction,
          options
        });
      }
    }
  }

  return questions;
};

const seedDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/novasync';
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected for seeding...');

    // Clear existing
    await Question.deleteMany({});
    console.log('Cleared existing questions');

    // Parse and Insert
    const questionsToInsert = parseData();
    await Question.insertMany(questionsToInsert);
    console.log(`Successfully seeded \${questionsToInsert.length} questions.`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDB();
