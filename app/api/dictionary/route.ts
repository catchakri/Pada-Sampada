import { NextRequest, NextResponse } from 'next/server';
import { getDictionaryTerms, saveDictionaryTerms } from '@/lib/backendStore';
import { BACKEND_RULES } from '@/lib/scoring';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const format = searchParams.get('format');
  const status = searchParams.get('status');

  const allTerms = getDictionaryTerms();
  let filtered = [...allTerms];
  if (status === 'hallOfFame') {
    filtered = filtered.filter((t) => t.status === 'hallOfFame');
  } else if (status === 'feed') {
    filtered = filtered.filter((t) => t.status === 'feed');
  }

  if (format === 'csv') {
    const headers = [
      'English Term',
      'Definition',
      'Category',
      'Telugu Proposals Count',
      'Official Telugu Word',
      'Meaning / Why',
      'Status',
    ];
    const rows = filtered.map((term) => {
      const champ = term.proposals.find((p) => p.isVerified) || term.proposals[0];
      return [
        `"${(term.englishTerm || '').replace(/"/g, '""')}"`,
        `"${(term.englishDefinition || '').replace(/"/g, '""')}"`,
        `"${term.category || ''}"`,
        term.proposals.length,
        `"${(champ?.teluguWord || '—').replace(/"/g, '""')}"`,
        `"${(champ?.meaning || '').replace(/"/g, '""')}"`,
        term.status === 'hallOfFame' ? 'Hall of Fame' : 'Live Feed',
      ].join(',');
    });

    const csvData = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
    return new NextResponse(csvData, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="padasampada_dictionary.csv"',
      },
    });
  }

  return NextResponse.json({
    success: true,
    totalTerms: allTerms.length,
    hallOfFameCount: allTerms.filter((t) => t.status === 'hallOfFame').length,
    feedCount: allTerms.filter((t) => t.status === 'feed').length,
    rules: BACKEND_RULES,
    terms: filtered,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (Array.isArray(body)) {
      saveDictionaryTerms(body);
      return NextResponse.json({ success: true, count: body.length });
    }
    return NextResponse.json({ error: 'Invalid format' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process request', details: String(error) }, { status: 500 });
  }
}
