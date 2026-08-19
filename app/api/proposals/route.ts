import { NextRequest, NextResponse } from 'next/server';
import { addTeluguProposal } from '@/lib/backendStore';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { termId, teluguWord, meaning, submittedBy, exampleSentence } = body;

    if (!termId || !teluguWord || !teluguWord.trim()) {
      return NextResponse.json({ error: 'పదం మరియు termId అవసరం.' }, { status: 400 });
    }

    const updatedTerm = addTeluguProposal(
      termId,
      teluguWord,
      meaning || '',
      submittedBy || 'తెలుగు మిత్రుడు',
      exampleSentence
    );

    if (!updatedTerm) {
      return NextResponse.json({ error: 'పదం దొరకలేదు.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, term: updatedTerm });
  } catch (error) {
    return NextResponse.json({ error: 'ప్రతిపాదనను చేర్చడంలో లోపం.', details: String(error) }, { status: 500 });
  }
}
