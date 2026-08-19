export type TechCategory =
  | 'దైనందిన సాంకేతికత'
  | 'AI & మెషిన్ లెర్నింగ్'
  | 'సాఫ్ట్‌వేర్ & కంప్యూటింగ్'
  | 'ఇంటర్నెట్ & సోషల్ మీడియా'
  | 'సైబర్ సెక్యూరిటీ'
  | 'ఎలక్ట్రానిక్స్ & సైన్స్'
  | 'వ్యాపారం & ఫిన్‌టెక్';

export interface TeluguProposal {
  id: string;
  termId: string;
  teluguWord: string; // కనిపెట్టిన తెలుగు పదం (ఉదా: రైలురేవు)
  pronunciation: string; // ఉచ్చారణ (ఉదా: Railurevu)
  meaning: string; // ఎందుకు / అర్థం (Why this word fits)
  exampleSentence?: string; // ఉదాహరణ వాక్యం
  submittedBy: string; // సమర్పించినవారు
  createdAt: string;
  upvotes: number;
  downvotes: number;
  voters: Record<string, 'up' | 'down'>;
  isVerified?: boolean; // True if this proposal is the current champion
}

export interface TechTerm {
  id: string;
  englishTerm: string; // ఆంగ్ల పదం (ఉదా: Railway Station)
  englishDefinition: string; // ఆంగ్ల భావన వివరణ
  category: TechCategory;
  requestedBy: string;
  createdAt: string;
  proposals: TeluguProposal[];
  status: 'feed' | 'hallOfFame'; // 'feed' = Live Feed; 'hallOfFame' = Hall of Fame
  promotedAt?: string; // timestamp when promoted to Hall of Fame
}
