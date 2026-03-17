import { useState, useEffect } from 'react';

interface Method {
  title: string;
  slug: string;
  summary: string;
  category: string;
  format: string;
  timeToFirstIncome: string;
  startupCost: string;
  skillLevel: string;
  locationFlexibility: string;
  physicalDemand: string;
  riskLevel: string;
  incomeType: string;
  bestFor: string[];
  notIdealFor: string[];
  whyItWorks: string;
  gettingStarted: string;
  relatedGuide: string;
}

interface Guide {
  slug: string;
  title: string;
}

interface Answers {
  hours?: string;
  capital?: string;
  skill?: string;
  format?: string;
  location?: string;
  physical?: string;
  risk?: string;
  goal?: string;
}

interface ScoredMethod {
  method: Method;
  score: number;
  reasons: string[];
}

function scoreMethod(method: Method, answers: Answers): ScoredMethod {
  let score = 0;
  const reasons: string[] = [];

  // Time / Speed to income matching
  const needsQuickIncome = answers.hours === 'under_5' || answers.hours === '5_to_10';
  if (needsQuickIncome && (method.timeToFirstIncome === 'same_week' || method.timeToFirstIncome === 'within_month')) {
    score += 3;
    reasons.push('Can produce income quickly, which fits your limited time availability');
  } else if (!needsQuickIncome && method.timeToFirstIncome === 'longer_term') {
    score += 1;
    reasons.push('A longer-term play that makes sense when you have more hours to invest');
  } else if (method.timeToFirstIncome === 'same_week' || method.timeToFirstIncome === 'within_month') {
    score += 2;
  }

  // Startup cost matching
  const capitalMap: Record<string, number> = { none: 0, under_100: 1, '100_to_500': 2, '500_plus': 3 };
  const userCapital = capitalMap[answers.capital || 'none'] ?? 0;
  const methodCost = capitalMap[method.startupCost] ?? 0;

  if (methodCost <= userCapital) {
    score += 3;
    if (methodCost === 0) {
      reasons.push('Requires no startup capital');
    } else {
      reasons.push('Startup cost fits within your stated budget');
    }
  } else if (methodCost === userCapital + 1) {
    score += 1;
    reasons.push('Startup cost is slightly above your stated budget but close');
  }

  // Skill level matching
  if (method.skillLevel === answers.skill) {
    score += 3;
    reasons.push(`Matches your ${answers.skill}-level skill confidence`);
  } else if (
    (answers.skill === 'advanced' && method.skillLevel === 'intermediate') ||
    (answers.skill === 'intermediate' && method.skillLevel === 'beginner')
  ) {
    score += 2;
    reasons.push('Skill requirements are below your level, making it easier to start');
  } else if (answers.skill === 'beginner' && method.skillLevel === 'beginner') {
    score += 3;
    reasons.push('Beginner-friendly — no specialized skills needed');
  }

  // Format matching
  if (answers.format === 'no_preference') {
    score += 2;
    // No specific reason needed
  } else if (method.format === answers.format) {
    score += 3;
    reasons.push(`Matches your preferred ${answers.format} work format`);
  } else if (method.format === 'hybrid') {
    score += 2;
    reasons.push('Hybrid format offers flexibility between online and offline work');
  }

  // Location matching
  const locationMatch = checkLocationMatch(method.locationFlexibility, answers.location);
  if (locationMatch.match) {
    score += locationMatch.score;
    if (locationMatch.reason) reasons.push(locationMatch.reason);
  }

  // Physical demand matching
  if (method.physicalDemand === answers.physical) {
    score += 2;
    reasons.push(`Physical demand level matches your comfort level`);
  } else if (
    (answers.physical === 'high' && method.physicalDemand !== 'high') ||
    (answers.physical === 'moderate' && method.physicalDemand === 'low')
  ) {
    score += 1;
  } else if (answers.physical === 'low' && method.physicalDemand === 'high') {
    score -= 1;
  }

  // Risk tolerance matching
  if (method.riskLevel === answers.risk) {
    score += 2;
    reasons.push(`Risk level aligns with your tolerance`);
  } else if (
    (answers.risk === 'high' && method.riskLevel !== 'high') ||
    (answers.risk === 'medium' && method.riskLevel === 'low')
  ) {
    score += 1;
  } else if (answers.risk === 'low' && method.riskLevel === 'high') {
    score -= 1;
  }

  // Income goal matching
  if (method.incomeType === answers.goal) {
    score += 3;
    const goalLabels: Record<string, string> = {
      side_income: 'side income',
      part_time: 'part-time income',
      full_time_path: 'full-time income path',
    };
    reasons.push(`Suited for ${goalLabels[answers.goal || ''] || 'your income goal'}`);
  } else if (
    (answers.goal === 'full_time_path' && method.incomeType === 'part_time') ||
    (answers.goal === 'part_time' && method.incomeType === 'side_income')
  ) {
    score += 1;
  }

  return { method, score, reasons };
}

function checkLocationMatch(
  methodLocation: string,
  userLocation: string | undefined
): { match: boolean; score: number; reason?: string } {
  if (!userLocation) return { match: true, score: 1 };

  if (methodLocation === 'anywhere') {
    return {
      match: true,
      score: userLocation === 'rural' || userLocation === 'small_town' ? 3 : 2,
      reason: 'Works from anywhere — no location constraint',
    };
  }

  if (methodLocation === 'urban_biased') {
    if (userLocation === 'urban' || userLocation === 'suburban') {
      return { match: true, score: 3, reason: 'Works well in your urban/suburban location' };
    }
    if (userLocation === 'small_town') {
      return { match: true, score: 1, reason: 'May work in a small town but typically favors larger markets' };
    }
    return { match: true, score: 0 };
  }

  if (methodLocation === 'local_market_needed') {
    if (userLocation === 'small_town' || userLocation === 'suburban') {
      return { match: true, score: 3, reason: 'Local market methods can work well in your area' };
    }
    if (userLocation === 'urban') {
      return { match: true, score: 2, reason: 'Works locally, though urban competition may be higher' };
    }
    if (userLocation === 'rural') {
      return { match: true, score: 1, reason: 'Depends on local demand in rural areas' };
    }
    return { match: true, score: 1 };
  }

  return { match: true, score: 1 };
}

interface Props {
  methods: Method[];
  guides: Guide[];
}

export default function AssessmentResults({ methods, guides }: Props) {
  const [results, setResults] = useState<ScoredMethod[]>([]);
  const [hasAnswers, setHasAnswers] = useState(false);
  const [answers, setAnswers] = useState<Answers>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem('assessment_answers');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && Object.keys(parsed).length > 0) {
          setAnswers(parsed);
          setHasAnswers(true);

          const scored = methods
            .map((m) => scoreMethod(m, parsed))
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);

          setResults(scored);
        }
      }
    } catch {
      // Ignore
    }
  }, [methods]);

  const getGuideForMethod = (relatedGuide: string) => {
    return guides.find((g) => g.slug === relatedGuide);
  };

  if (!hasAnswers) {
    return (
      <div className="text-center py-16 bg-white/80 backdrop-blur-sm border border-ink/5 rounded-3xl p-10">
        <h2 className="font-sans font-medium text-2xl text-ink mb-4">No assessment data found</h2>
        <p className="font-serif text-lg text-ink/60 mb-8">
          It looks like you haven't completed the assessment yet, or your browser data was cleared.
        </p>
        <a
          href="/assessment"
          className="bg-coral inline-block font-sans font-medium text-lg px-8 py-4 rounded-full shadow-lg shadow-coral/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 text-white"
        >
          Take the Assessment
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Results Cards */}
      {results.map((result, index) => {
        const guide = getGuideForMethod(result.method.relatedGuide);
        return (
          <div
            key={result.method.slug}
            className="bg-white/80 backdrop-blur-sm border border-ink/5 rounded-3xl p-8 md:p-10 hover:shadow-md transition-all"
          >
            {/* Rank Badge */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-coral/10 text-coral font-sans font-bold text-lg flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <div>
                  <h2 className="font-sans font-medium text-2xl text-ink">{result.method.title}</h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-xs font-sans bg-vanilla px-3 py-1 rounded-full text-ink/60">
                      {result.method.format}
                    </span>
                    <span className="text-xs font-sans bg-vanilla px-3 py-1 rounded-full text-ink/60">
                      {result.method.skillLevel}
                    </span>
                    <span className="text-xs font-sans bg-vanilla px-3 py-1 rounded-full text-ink/60">
                      {result.method.startupCost === 'none'
                        ? '$0 start'
                        : result.method.startupCost.replace(/_/g, ' ')}
                    </span>
                    <span className="text-xs font-sans bg-vanilla px-3 py-1 rounded-full text-ink/60">
                      {result.method.riskLevel} risk
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <p className="font-serif text-lg text-ink/80 leading-relaxed mb-6">
              {result.method.summary}
            </p>

            {/* Why This Matches */}
            {result.reasons.length > 0 && (
              <div className="bg-vanilla/30 rounded-2xl p-6 mb-6">
                <h3 className="font-sans font-medium text-sm text-ink/60 uppercase tracking-wide mb-3">
                  Why this matches you
                </h3>
                <ul className="space-y-2">
                  {result.reasons.map((reason, i) => (
                    <li key={i} className="flex items-start gap-2 text-ink/70">
                      <span className="text-coral mt-1.5 shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5"/>
                          <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      <span className="font-serif text-base">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Best For / Not Ideal For */}
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div>
                <h4 className="font-sans text-xs font-medium text-ink/50 uppercase tracking-wide mb-2">
                  Best for
                </h4>
                <ul className="space-y-1">
                  {result.method.bestFor.map((item, i) => (
                    <li key={i} className="font-serif text-sm text-ink/60">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-sans text-xs font-medium text-ink/50 uppercase tracking-wide mb-2">
                  Not ideal for
                </h4>
                <ul className="space-y-1">
                  {result.method.notIdealFor.map((item, i) => (
                    <li key={i} className="font-serif text-sm text-ink/60">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Guide Link */}
            {guide && (
              <a
                href={`/guides/${guide.slug}`}
                className="inline-flex items-center gap-2 text-coral font-sans font-medium text-sm tracking-wide uppercase hover:opacity-80 transition-opacity"
              >
                Read the Guide
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            )}
          </div>
        );
      })}

      {/* Disclaimer */}
      <div className="bg-vanilla/30 rounded-2xl p-6 text-center">
        <p className="font-serif text-sm text-ink/50 leading-relaxed">
          These recommendations are based on the information you provided and are meant to help you explore options — not guarantee outcomes. Income depends on many factors including effort, market conditions, and experience. This is not financial or career advice.
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <a
          href="/assessment"
          className="font-sans font-medium text-ink/70 px-6 py-3 border border-ink/10 rounded-full hover:border-coral/30 hover:text-coral transition-all text-center"
        >
          Retake Assessment
        </a>
        <a
          href="/guides"
          className="font-sans font-medium text-ink/70 px-6 py-3 border border-ink/10 rounded-full hover:border-coral/30 hover:text-coral transition-all text-center"
        >
          Browse All Guides
        </a>
      </div>

      {/* Email CTA */}
      <div className="bg-ink rounded-3xl p-8 md:p-10 text-center mt-8">
        <h3 className="font-sans font-medium text-2xl text-canvas mb-3">Get your custom action plan</h3>
        <p className="font-serif text-lg text-canvas/60 italic mb-6">
          Join the email list for a tailored plan based on your results, practical follow-ups, and curated resources.
        </p>
        <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3" data-netlify="true" name="results-newsletter" method="POST">
          <input
            type="email"
            name="email"
            placeholder="Your best email address"
            required
            className="w-full border rounded-full px-6 py-4 text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-coral transition-all bg-white border-transparent"
          />
          <button
            type="submit"
            className="bg-coral px-8 py-4 rounded-full font-sans font-medium hover:text-coral transition-all text-white hover:bg-white whitespace-nowrap"
          >
            Get My Plan
          </button>
        </form>
      </div>
    </div>
  );
}
