import { useState, useEffect } from 'react';

interface QuizStep {
  id: string;
  question: string;
  description: string;
  options: { value: string; label: string; description?: string }[];
}

const steps: QuizStep[] = [
  {
    id: 'hours',
    question: 'How many hours per week can you commit?',
    description: 'Be honest about your real availability, not your ideal scenario.',
    options: [
      { value: 'under_5', label: 'Under 5 hours', description: 'Weekends or spare moments only' },
      { value: '5_to_10', label: '5–10 hours', description: 'A few evenings or one weekend day' },
      { value: '10_to_20', label: '10–20 hours', description: 'Regular part-time commitment' },
      { value: '20_to_40', label: '20–40 hours', description: 'Significant weekly investment' },
      { value: '40_plus', label: '40+ hours', description: 'Full-time focus' },
    ],
  },
  {
    id: 'capital',
    question: 'What is your starting budget?',
    description: 'Only count money you can comfortably set aside without financial stress.',
    options: [
      { value: 'none', label: '$0', description: 'Starting from zero' },
      { value: 'under_100', label: 'Under $100', description: 'Very limited budget' },
      { value: '100_to_500', label: '$100–$500', description: 'Some room to invest' },
      { value: '500_plus', label: '$500+', description: 'Meaningful starting capital' },
    ],
  },
  {
    id: 'skill',
    question: 'How would you describe your skill confidence?',
    description: 'Think about marketable skills — writing, design, trades, tech, teaching, organizing, etc.',
    options: [
      { value: 'beginner', label: 'Beginner', description: 'No specific marketable skills yet' },
      { value: 'intermediate', label: 'Intermediate', description: 'Some professional or practical skills' },
      { value: 'advanced', label: 'Advanced', description: 'Strong skills in a specific area' },
    ],
  },
  {
    id: 'format',
    question: 'What work format do you prefer?',
    description: 'There is no wrong answer — just what feels more natural to you.',
    options: [
      { value: 'online', label: 'Online / Remote', description: 'Work from anywhere with internet' },
      { value: 'offline', label: 'Offline / In-person', description: 'Hands-on, local, or physical work' },
      { value: 'hybrid', label: 'Hybrid', description: 'Mix of online and offline' },
      { value: 'no_preference', label: 'No preference', description: 'Open to either approach' },
    ],
  },
  {
    id: 'location',
    question: 'What best describes your location?',
    description: 'This helps us filter for methods that work in your area.',
    options: [
      { value: 'anywhere', label: 'Anywhere (remote)', description: 'Location does not matter for me' },
      { value: 'urban', label: 'Urban / Large city', description: 'High population density' },
      { value: 'suburban', label: 'Suburban', description: 'Near a city but not in it' },
      { value: 'small_town', label: 'Small town', description: 'Limited local market' },
      { value: 'rural', label: 'Rural', description: 'Very low population density' },
    ],
  },
  {
    id: 'physical',
    question: 'How much physical activity are you comfortable with?',
    description: 'Some income paths involve hands-on or physically demanding work.',
    options: [
      { value: 'low', label: 'Low', description: 'Desk-based or minimal physical effort' },
      { value: 'moderate', label: 'Moderate', description: 'Some moving around, light physical tasks' },
      { value: 'high', label: 'High', description: 'Comfortable with physical labor' },
    ],
  },
  {
    id: 'risk',
    question: 'What is your risk tolerance?',
    description: 'How comfortable are you with income uncertainty in the early stages?',
    options: [
      { value: 'low', label: 'Low', description: 'I need predictable, stable returns' },
      { value: 'medium', label: 'Medium', description: 'Some variability is acceptable' },
      { value: 'high', label: 'High', description: 'I can handle significant uncertainty' },
    ],
  },
  {
    id: 'income',
    question: 'What is your income goal?',
    description: 'This helps prioritize methods that match your ambition level.',
    options: [
      { value: 'side_income', label: 'Side income', description: 'Extra cash alongside my main income' },
      { value: 'part_time', label: 'Part-time income', description: 'Meaningful regular income, not full-time' },
      { value: 'full_time_path', label: 'Full-time path', description: 'Building toward replacing my main income' },
    ],
  },
];

export default function AssessmentQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isComplete, setIsComplete] = useState(false);

  // Restore answers from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('htmm_assessment');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed === 'object' && parsed !== null) {
          setAnswers(parsed);
        }
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  const step = steps[currentStep];
  const progress = ((currentStep) / steps.length) * 100;
  const selectedValue = answers[step?.id] || '';

  const handleSelect = (value: string) => {
    const updated = { ...answers, [step.id]: value };
    setAnswers(updated);

    // Save to localStorage
    try {
      localStorage.setItem('htmm_assessment', JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }

    // Auto-advance after a short delay
    setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setIsComplete(true);
        window.location.href = '/assessment/results';
      }
    }, 300);
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (isComplete) {
    return (
      <div className="text-center py-16">
        <div className="animate-pulse">
          <p className="font-sans font-medium text-2xl text-ink mb-4">Analyzing your answers...</p>
          <p className="font-serif text-lg text-ink/60">Redirecting to your results.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm border border-ink/5 rounded-[2rem] p-8 md:p-12 shadow-sm">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="font-sans text-sm text-ink/50">
            Question {currentStep + 1} of {steps.length}
          </span>
          <span className="font-sans text-sm text-ink/50">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full h-2 bg-ink/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-coral rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mb-8">
        <h2 className="font-sans font-medium text-2xl md:text-3xl text-ink tracking-tight mb-2">
          {step.question}
        </h2>
        <p className="font-serif text-lg text-ink/60">{step.description}</p>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {step.options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleSelect(option.value)}
            className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 group ${
              selectedValue === option.value
                ? 'border-coral bg-coral/5 shadow-sm'
                : 'border-ink/5 hover:border-coral/30 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-sans font-medium text-ink block">{option.label}</span>
                {option.description && (
                  <span className="font-serif text-sm text-ink/50 block mt-0.5">{option.description}</span>
                )}
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-all ${
                  selectedValue === option.value
                    ? 'border-coral bg-coral'
                    : 'border-ink/20 group-hover:border-coral/40'
                }`}
              >
                {selectedValue === option.value && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-ink/5">
        {currentStep > 0 ? (
          <button
            onClick={goBack}
            className="font-sans font-medium text-sm text-ink/50 hover:text-ink transition-colors"
          >
            &larr; Back
          </button>
        ) : (
          <div />
        )}
        {selectedValue && currentStep < steps.length - 1 && (
          <button
            onClick={() => setCurrentStep(currentStep + 1)}
            className="font-sans font-medium text-sm text-coral hover:text-ink transition-colors"
          >
            Next &rarr;
          </button>
        )}
        {selectedValue && currentStep === steps.length - 1 && (
          <button
            onClick={() => {
              setIsComplete(true);
              window.location.href = '/assessment/results';
            }}
            className="font-sans font-medium text-sm bg-coral text-white px-6 py-2.5 rounded-full hover:shadow-lg transition-all"
          >
            See My Results
          </button>
        )}
      </div>
    </div>
  );
}
