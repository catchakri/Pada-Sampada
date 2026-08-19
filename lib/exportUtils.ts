import { TechTerm } from './types';

export function exportTermsToJson(terms: TechTerm[]) {
  const jsonStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(terms, null, 2));
  const link = document.createElement('a');
  link.href = jsonStr;
  link.download = `padasampada_telugu_dictionary_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function exportTermsToCsv(terms: TechTerm[]) {
  const headers = [
    'English Term',
    'Definition',
    'Category',
    'Proposed Telugu Word',
    'Pronunciation',
    'Meaning / Why it fits',
    'Example Sentence',
    'Submitted By',
    'Upvotes',
    'Downvotes',
    'Net Votes',
    'Is Official Champion',
    'Term Status',
  ];

  const escapeCsv = (val: string | number | boolean | undefined) => {
    if (val === undefined || val === null) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows: string[] = [];

  terms.forEach((term) => {
    if (term.proposals.length === 0) {
      rows.push([
        escapeCsv(term.englishTerm),
        escapeCsv(term.englishDefinition),
        escapeCsv(term.category),
        escapeCsv('—'),
        escapeCsv(''),
        escapeCsv(''),
        escapeCsv(''),
        escapeCsv(term.requestedBy),
        escapeCsv(0),
        escapeCsv(0),
        escapeCsv(0),
        escapeCsv(false),
        escapeCsv(term.status === 'hallOfFame' ? 'Hall of Fame' : 'Live Feed'),
      ].join(','));
    } else {
      term.proposals.forEach((p) => {
        const netVotes = (p.upvotes || 0) - (p.downvotes || 0);
        rows.push([
          escapeCsv(term.englishTerm),
          escapeCsv(term.englishDefinition),
          escapeCsv(term.category),
          escapeCsv(p.teluguWord),
          escapeCsv(p.pronunciation),
          escapeCsv(p.meaning),
          escapeCsv(p.exampleSentence || ''),
          escapeCsv(p.submittedBy),
          escapeCsv(p.upvotes || 0),
          escapeCsv(p.downvotes || 0),
          escapeCsv(netVotes),
          escapeCsv(p.isVerified ? 'Official Champion' : 'Proposal'),
          escapeCsv(term.status === 'hallOfFame' ? 'Hall of Fame' : 'Live Feed'),
        ].join(','));
      });
    }
  });

  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `padasampada_telugu_dictionary_${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
