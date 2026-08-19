import { NextRequest, NextResponse } from 'next/server';
import { voteProposalBackend } from '@/lib/backendStore';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { termId, proposalId, voteType, userId } = body;

    if (!termId || !proposalId || !voteType) {
      return NextResponse.json({ error: 'అవసరమైన వివరాలు లేవు.' }, { status: 400 });
    }

    const updatedTerm = voteProposalBackend(
      termId,
      proposalId,
      voteType as 'up' | 'down',
      userId || 'anonymous_user'
    );

    if (!updatedTerm) {
      return NextResponse.json({ error: 'పదం దొరకలేదు.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, term: updatedTerm });
  } catch (error) {
    return NextResponse.json({ error: 'ఓటింగ్ లోపం.', details: String(error) }, { status: 500 });
  }
}
