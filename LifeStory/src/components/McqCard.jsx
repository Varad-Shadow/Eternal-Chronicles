import React, { useState } from 'react';
import { useStoryStore } from '../store/useStoryStore';

const McqCard = ({ question, onNext, isLastQuestion }) => {
  const [localSelectedOption, setLocalSelectedOption] = useState(null);
  const answerCurrentQuestion = useStoryStore((state) => state.answerCurrentQuestion);

  const handleOptionClick = (optionIndex, optionText) => {
    setLocalSelectedOption({ index: optionIndex, text: optionText });
  };

  const handleNextClick = () => {
    if (localSelectedOption) {
      answerCurrentQuestion(localSelectedOption.text);
      setLocalSelectedOption(null); // Reset for the next question
      onNext();
    }
  };

  if (!question) return null;

  return (
    <div className="w-full max-w-4xl mx-auto p-8 md:p-12 bg-[#F9F6F0] rounded-xl shadow-2xl border border-[#D5C7A3] relative overflow-hidden">
      {/* Decorative Corner Elements (Antique Bronze/Gold feel) */}
      <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-[#B89947] rounded-tl-xl opacity-70"></div>
      <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-[#B89947] rounded-tr-xl opacity-70"></div>
      <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-[#B89947] rounded-bl-xl opacity-70"></div>
      <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-[#B89947] rounded-br-xl opacity-70"></div>

      {/* Chapter/Category Header */}
      <div className="text-center mb-8">
        <span className="text-sm font-semibold tracking-widest text-[#8C6D31] uppercase">
          Chapter: {question.category}
        </span>
        <h2 className="mt-4 text-3xl md:text-4xl font-serif text-[#1A2E35] leading-snug">
          {question.questionText}
        </h2>
      </div>

      {/* Options Grid */}
      <div className="flex flex-col gap-5 my-10">
        {question.options.map((optionText, index) => {
          const isSelected = localSelectedOption?.index === index;
          return (
            <button
              key={index}
              onClick={() => handleOptionClick(index, optionText)}
              className={`relative w-full text-left p-6 rounded-lg transition-all duration-300 ease-in-out border-2 shadow-sm font-sans text-lg
                ${
                  isSelected
                    ? 'bg-[#EAF3F5] border-[#0A4D68] text-[#0A4D68] shadow-[0_0_15px_rgba(10,77,104,0.3)] transform scale-[1.01]'
                    : 'bg-[#FCFAF5] border-[#E2D5B5] text-[#3A4A4F] hover:bg-[#F3EFE6] hover:border-[#B89947]'
                }
              `}
            >
              {/* Option Text */}
              <span className="relative z-10 leading-relaxed font-medium">
                {optionText}
              </span>

              {/* Selection Indicator Line */}
              {isSelected && (
                <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#0A4D68] rounded-l-md shadow-[0_0_8px_#0A4D68]"></div>
              )}
            </button>
          );
        })}
      </div>

      {/* Action Area */}
      <div className="flex justify-end mt-8 border-t border-[#E2D5B5] pt-6">
        <button
          onClick={handleNextClick}
          disabled={!localSelectedOption}
          className={`px-10 py-4 font-serif text-xl rounded shadow-md transition-all duration-300 flex items-center gap-3
            ${
              !localSelectedOption
                ? 'bg-[#E5DCC5] text-[#A69C86] cursor-not-allowed border border-[#D5C7A3]'
                : 'bg-gradient-to-r from-[#B89947] to-[#D4AF37] text-[#1A1A1A] hover:shadow-lg hover:from-[#C9A953] hover:to-[#E5C158] border border-[#8C6D31] cursor-pointer'
            }
          `}
        >
          {isLastQuestion ? 'Generate My Story ✨' : 'Continue Journey'}
          {!isLastQuestion && (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default McqCard;
