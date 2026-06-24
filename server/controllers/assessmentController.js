import Question from '../models/Question.js';
import Result from '../models/Result.js';

// @route   GET /api/assessment/start
// @desc    Get 10 random questions without weights
export const startAssessment = async (req, res) => {
  try {
    const questions = await Question.aggregate([
      { $sample: { size: 10 } },
      { 
        $project: {
          questionText: 1,
          "options.text": 1 // Exclude value, traitCategory, weightingDirection
        } 
      }
    ]);

    if (!questions || questions.length === 0) {
      return res.status(404).json({ message: "No questions available in the database." });
    }

    res.status(200).json(questions);
  } catch (error) {
    console.error("Error starting assessment:", error);
    res.status(500).json({ message: "Server error starting assessment" });
  }
};

// @route   POST /api/assessment/submit
// @desc    Submit answers and calculate OCEAN scores
export const submitAssessment = async (req, res) => {
  try {
    // Expected format: [{ questionId: "...", selectedOptionIndex: 0 }, ...]
    const { answers, userId = `anon_${Date.now()}` } = req.body; 

    if (!answers || !Array.isArray(answers) || answers.length !== 10) {
      return res.status(400).json({ message: "Invalid submission. Exactly 10 answers required." });
    }

    let scores = {
      openness: 0,
      conscientiousness: 0,
      extraversion: 0,
      agreeableness: 0,
      neuroticism: 0
    };

    // Calculate scores
    for (const answer of answers) {
      const question = await Question.findById(answer.questionId);
      if (!question) continue; // Skip invalid questions

      const selectedOption = question.options[answer.selectedOptionIndex];
      if (selectedOption && selectedOption.value !== undefined) {
        scores[question.traitCategory] += selectedOption.value;
      }
    }

    // Determine Highest and Lowest Traits
    const traits = Object.keys(scores);
    const highestTrait = traits.reduce((a, b) => scores[a] > scores[b] ? a : b);
    const lowestTrait = traits.reduce((a, b) => scores[a] < scores[b] ? a : b);

    // Dynamic Conclusion Generator
    const conclusionStr = generateConclusion(highestTrait, lowestTrait);

    // Save to database
    const newResult = new Result({
      userId,
      scores,
      summary: conclusionStr,
      highestTrait,
      lowestTrait
    });

    const savedResult = await newResult.save();

    res.status(200).json(savedResult);
  } catch (error) {
    console.error("Error submitting assessment:", error);
    res.status(500).json({ message: "Server error calculating results" });
  }
};

export const getResult = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id);
    if (!result) return res.status(404).json({ message: "Result not found" });
    res.status(200).json(result);
  } catch (error) {
    console.error("Error fetching result:", error);
    res.status(500).json({ message: "Server error fetching result" });
  }
};

// Helper function for dynamic conclusions
const generateConclusion = (highest, lowest) => {
  const summaries = {
    openness: "You are highly creative, open to new experiences, and intellectually curious.",
    conscientiousness: "You are organized, disciplined, and goal-oriented, displaying strong dependability.",
    extraversion: "You thrive in social settings, draw energy from others, and are highly expressive.",
    agreeableness: "You are compassionate, cooperative, and empathetic towards others.",
    neuroticism: "You experience emotions deeply and may be sensitive to stress and environmental shifts."
  };

  const struggles = {
    openness: "may prefer routine over novelty.",
    conscientiousness: "might take a more relaxed, spontaneous approach to planning.",
    extraversion: "tend to recharge in solitude and prefer quieter environments.",
    agreeableness: "can be highly objective and competitive when necessary.",
    neuroticism: "are generally emotionally resilient and remain calm under pressure."
  };

  return `${summaries[highest]} Conversely, you ${struggles[lowest]}`;
};
