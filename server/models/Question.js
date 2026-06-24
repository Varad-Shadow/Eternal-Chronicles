import mongoose from 'mongoose';

const OptionSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  value: {
    type: Number,
    required: true
  }
}, { _id: false });

const QuestionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: true,
    trim: true
  },
  traitCategory: {
    type: String,
    required: true,
    enum: ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism']
  },
  weightingDirection: {
    type: Number,
    required: true,
    enum: [1, -1]
  },
  options: {
    type: [OptionSchema],
    required: true,
    validate: [arr => arr.length >= 2, 'A question must have at least 2 options']
  }
}, {
  timestamps: true
});

export default mongoose.model('Question', QuestionSchema);
