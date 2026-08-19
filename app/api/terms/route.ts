import { NextRequest, NextResponse } from 'next/server';
import { getDictionaryTerms, addEnglishTerm } from '@/lib/backendStore';

export async function GET() {
  const terms = getDictionaryTerms();
  return NextResponse.json({ success: true, terms });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { englishTerm, englishDefinition, category, requestedBy, initialTeluguWord, initialMeaning } = body;

    if (!englishTerm || !englishTerm.trim()) {
      return NextResponse.json({ error: 'ఆంగ్ల పదం తప్పనిసరి.' }, { status: 400 });
    }

    const created = addEnglishTerm(
      englishTerm,
      englishDefinition || '',
      category || 'దైనందిన సాంకేతికత',
      requestedBy || 'తెలుగు మిత్రుడు',
      initialTeluguWord,
      initialMeaning
    );

    return NextResponse.json({ success: true, term: created });
  } catch (error) {
    return NextResponse.json({ error: 'సర్వర్ లోపం సంభవించింది.', details: String(error) }, { status: 500 });
  }
}
