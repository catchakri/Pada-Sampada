import { TeluguProposal, TechTerm } from './types';

export const BACKEND_RULES = {
  REQUIRED_NET_VOTES: 3, // Needs at least 3 net upvotes to be eligible for Hall of Fame
  REQUIRED_UPVOTE_RATIO: 65, // Needs at least 65% positive sentiment
  BREVITY_WEIGHT: 30,
} as const;

export interface FitnessResult {
  netVotes: number;
  upvoteRatio: number;
  isShorter: boolean;
  teluguCharCount: number;
  englishCharCount: number;
  isEligible: boolean;
  score: number;
}

/**
 * Backend calculation for proposal fitness and length comparisons.
 */
export function calculateProposalFitness(
  englishTerm: string,
  proposal: TeluguProposal
): FitnessResult {
  const up = proposal.upvotes || 0;
  const down = proposal.downvotes || 0;
  const total = up + down;
  const netVotes = up - down;
  const upvoteRatio = total > 0 ? Math.round((up / total) * 100) : 100;

  const cleanEng = englishTerm.replace(/[^a-zA-Z0-9]/g, '');
  const englishCharCount = cleanEng.length || 1;

  const teluguMatches = proposal.teluguWord.match(/[\u0C00-\u0C7F]/g) || [];
  const teluguCharCount = teluguMatches.length || proposal.teluguWord.length;

  const isShorter = teluguCharCount <= englishCharCount;

  let brevityScore = 15;
  if (teluguCharCount < englishCharCount * 0.7) {
    brevityScore = 30; // Very compact
  } else if (teluguCharCount <= englishCharCount) {
    brevityScore = 25;
  } else {
    brevityScore = 10;
  }

  let sentimentScore = 0;
  if (netVotes > 0) {
    sentimentScore = Math.min(50, Math.round((upvoteRatio / 100) * 30 + Math.min(20, netVotes * 5)));
  } else {
    sentimentScore = 10;
  }

  const score = Math.min(100, brevityScore + sentimentScore + (proposal.meaning?.length >= 5 ? 20 : 10));

  const isEligible =
    netVotes >= BACKEND_RULES.REQUIRED_NET_VOTES &&
    upvoteRatio >= BACKEND_RULES.REQUIRED_UPVOTE_RATIO;

  return {
    netVotes,
    upvoteRatio,
    isShorter,
    teluguCharCount,
    englishCharCount,
    isEligible,
    score,
  };
}

/**
 * Backend engine to evaluate term status:
 * 1. Evaluates all proposals under the term.
 * 2. If a proposal meets the criteria (3+ net votes, 65%+ ratio), it can qualify for Hall of Fame.
 * 3. Picks the top scoring proposal as the current champion.
 */
export function evaluateTermBackend(term: TechTerm): TechTerm {
  if (!term.proposals || term.proposals.length === 0) {
    return { ...term, status: 'feed' };
  }

  const evaluated = term.proposals.map((p) => ({
    proposal: p,
    fitness: calculateProposalFitness(term.englishTerm, p),
  }));

  // Find eligible proposals
  const eligible = evaluated.filter((e) => e.fitness.isEligible);

  if (eligible.length === 0) {
    // No proposal has achieved the required votes yet -> stays in Live Feed
    const updatedProps = term.proposals.map((p) => ({ ...p, isVerified: false }));
    return {
      ...term,
      proposals: updatedProps,
      status: 'feed',
    };
  }

  // Sort eligible proposals: highest score, highest net votes, shorter length
  eligible.sort((a, b) => {
    if (b.fitness.score !== a.fitness.score) return b.fitness.score - a.fitness.score;
    if (b.fitness.netVotes !== a.fitness.netVotes) return b.fitness.netVotes - a.fitness.netVotes;
    return a.fitness.teluguCharCount - b.fitness.teluguCharCount;
  });

  const bestChampion = eligible[0].proposal;

  const updatedProps = term.proposals.map((p) => ({
    ...p,
    isVerified: p.id === bestChampion.id,
  }));

  return {
    ...term,
    proposals: updatedProps,
    status: 'hallOfFame',
    promotedAt: term.promotedAt || new Date().toISOString(),
  };
}
