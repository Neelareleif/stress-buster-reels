import React, { useState } from 'react';
import { Star, X, CheckCircle } from 'lucide-react';

interface RateAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RateAppModal: React.FC<RateAppModalProps> = ({ isOpen, onClose }) => {
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121212]/90 backdrop-blur-xl animate-fade-in">
      <div className="w-full max-w-sm bg-[#1A1D20] border border-[#6D8196]/40 rounded-[20px] p-5 text-[#FFFFE3] shadow-2xl relative text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-[#121212] text-[#CBCBCB] hover:text-[#FFFFE3]"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 flex flex-col items-center">
            <CheckCircle className="w-12 h-12 text-emerald-400 mb-2 animate-bounce" />
            <h3 className="text-base font-bold text-[#FFFFE3]">Thank You for Rating!</h3>
            <p className="text-xs text-[#CBCBCB] mt-1">Your 5-star review helps us grow VidStatus Tamil!</p>
          </div>
        ) : (
          <>
            <h3 className="text-base font-bold text-[#FFFFE3] mb-1">Enjoying VidStatus Tamil?</h3>
            <p className="text-xs text-[#CBCBCB] mb-4">
              Please take a moment to rate us on Google Play Store!
            </p>

            <div className="flex justify-center gap-2 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-125"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= rating ? 'text-amber-400 fill-amber-400' : 'text-stone-600'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              className="w-full py-2.5 rounded-full bg-[#6D8196] hover:bg-[#4A5D70] text-[#FFFFE3] text-xs font-bold shadow-lg transition-all"
            >
              Submit Rating
            </button>
          </>
        )}
      </div>
    </div>
  );
};
