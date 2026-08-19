import { TechTerm } from './types';
import { evaluateTermBackend } from './scoring';

// Global in-memory data store for the full-stack server
const GLOBAL_TERMS_KEY = '__PADASAMPADA_TERMS__';

declare global {
  var __PADASAMPADA_TERMS__: TechTerm[] | undefined;
}

// Initial single seed word: Railway Station -> రైలురేవు with 1 real like (from author), awaiting community votes
const SEED_DATA: TechTerm[] = [
  {
    id: 'term_railway_station',
    englishTerm: 'Railway Station',
    englishDefinition: 'A place where trains regularly stop for passengers to get on and off or for goods to be loaded.',
    category: 'దైనందిన సాంకేతికత',
    requestedBy: 'భాషాభిమాని',
    createdAt: new Date().toISOString(),
    proposals: [
      {
        id: 'prop_railurevu',
        termId: 'term_railway_station',
        teluguWord: 'రైలురేవు',
        pronunciation: 'Railurevu',
        meaning: 'ఓడలు ఆగే రేవు (port/harbor) లాగే రైళ్లు ఆగి ప్రయాణికులు ఎక్కిదిగే స్థావరం. చిన్నదైన, సహజమైన తెలుగింపు.',
        exampleSentence: 'సాయంత్రం 5 గంటలకి సికింద్రాబాద్ రైలురేవు వద్ద కలుద్దాం.',
        submittedBy: 'విజ్ఞాన అన్వేషకుడు',
        createdAt: new Date().toISOString(),
        upvotes: 1, // Exactly 1 real upvote from the submitter, 0 fake likes
        downvotes: 0,
        voters: {},
        isVerified: false,
      },
    ],
    status: 'feed', // In Live Feed because it has 1 upvote (< 3 required for Hall of Fame)
  },
];

export function getDictionaryTerms(): TechTerm[] {
  if (!globalThis[GLOBAL_TERMS_KEY]) {
    globalThis[GLOBAL_TERMS_KEY] = SEED_DATA.map((t) => evaluateTermBackend(t));
  }
  return globalThis[GLOBAL_TERMS_KEY];
}

export function saveDictionaryTerms(terms: TechTerm[]): TechTerm[] {
  globalThis[GLOBAL_TERMS_KEY] = terms;
  return terms;
}

export function addEnglishTerm(
  englishTerm: string,
  englishDefinition: string,
  category: TechTerm['category'],
  requestedBy: string,
  initialTeluguWord?: string,
  initialMeaning?: string
): TechTerm {
  const terms = getDictionaryTerms();
  const termId = `term_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

  const proposals = [];
  if (initialTeluguWord && initialTeluguWord.trim()) {
    proposals.push({
      id: `prop_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      termId,
      teluguWord: initialTeluguWord.trim(),
      pronunciation: initialTeluguWord.trim(),
      meaning: initialMeaning?.trim() || 'ఆంగ్ల భావనకు తగిన తెలుగు పదం.',
      submittedBy: requestedBy || 'తెలుగు మిత్రుడు',
      createdAt: new Date().toISOString(),
      upvotes: 1, // 1 real vote from submitter
      downvotes: 0,
      voters: {},
      isVerified: false,
    });
  }

  const rawTerm: TechTerm = {
    id: termId,
    englishTerm: englishTerm.trim(),
    englishDefinition: englishDefinition.trim() || 'సాంకేతిక భావన.',
    category: category || 'దైనందిన సాంకేతికత',
    requestedBy: requestedBy || 'తెలుగు అన్వేషకుడు',
    createdAt: new Date().toISOString(),
    proposals,
    status: 'feed',
  };

  const newTerm = evaluateTermBackend(rawTerm);
  terms.unshift(newTerm);
  saveDictionaryTerms(terms);
  return newTerm;
}

export function addTeluguProposal(
  termId: string,
  teluguWord: string,
  meaning: string,
  submittedBy: string,
  exampleSentence?: string
): TechTerm | null {
  const terms = getDictionaryTerms();
  const index = terms.findIndex((t) => t.id === termId);
  if (index === -1) return null;

  const currentTerm = terms[index];

  const newProp = {
    id: `prop_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    termId,
    teluguWord: teluguWord.trim(),
    pronunciation: teluguWord.trim(),
    meaning: meaning.trim() || 'ఆంగ్ల భావనకు తగిన తెలుగు వ్యక్తీకరణ.',
    exampleSentence: exampleSentence?.trim(),
    submittedBy: submittedBy || 'తెలుగు మిత్రుడు',
    createdAt: new Date().toISOString(),
    upvotes: 1, // Starts with 1 initial upvote
    downvotes: 0,
    voters: {},
    isVerified: false,
  };

  // Requirement: Adding a new proposal to a term (even in Hall of Fame)
  // immediately demotes the term to live feed for open voting!
  const updatedTermWithProposal: TechTerm = {
    ...currentTerm,
    proposals: [newProp, ...currentTerm.proposals],
    status: 'feed', // Demoted to live feed for open voting
  };

  // Re-evaluate
  const finalTerm = evaluateTermBackend(updatedTermWithProposal);
  terms[index] = finalTerm;
  saveDictionaryTerms(terms);
  return finalTerm;
}

export function voteProposalBackend(
  termId: string,
  proposalId: string,
  voteType: 'up' | 'down',
  userId: string
): TechTerm | null {
  const terms = getDictionaryTerms();
  const index = terms.findIndex((t) => t.id === termId);
  if (index === -1) return null;

  const currentTerm = terms[index];
  const updatedProposals = currentTerm.proposals.map((prop) => {
    if (prop.id !== proposalId) return prop;

    const voters = { ...(prop.voters || {}) };
    const prevVote = voters[userId];
    let up = prop.upvotes || 0;
    let down = prop.downvotes || 0;

    if (prevVote === voteType) {
      // Toggle off
      delete voters[userId];
      if (voteType === 'up') up = Math.max(0, up - 1);
      if (voteType === 'down') down = Math.max(0, down - 1);
    } else {
      if (prevVote === 'up') up = Math.max(0, up - 1);
      if (prevVote === 'down') down = Math.max(0, down - 1);
      voters[userId] = voteType;
      if (voteType === 'up') up += 1;
      if (voteType === 'down') down += 1;
    }

    return {
      ...prop,
      upvotes: up,
      downvotes: down,
      voters,
    };
  });

  const intermediateTerm: TechTerm = {
    ...currentTerm,
    proposals: updatedProposals,
  };

  // Recalculate status and champion in backend
  const evaluatedTerm = evaluateTermBackend(intermediateTerm);
  terms[index] = evaluatedTerm;
  saveDictionaryTerms(terms);
  return evaluatedTerm;
}
