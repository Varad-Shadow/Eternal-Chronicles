import mongoose from 'mongoose';

const ResultSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  scores: {
    openness: { type: Number, required: true },
    conscientiousness: { type: Number, required: true },
    extraversion: { type: Number, required: true },
    agreeableness: { type: Number, required: true },
    neuroticism: { type: Number, required: true }
  },
  summary: {
    type: String,
    required: true
  },
  highestTrait: {
    type: String,
    required: true
  },
  lowestTrait: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Result', ResultSchema);
