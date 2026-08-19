// Lightweight English-to-Telugu phonetic transliteration engine and character map

const vowelsMap: Record<string, string> = {
  a: 'అ',
  aa: 'ఆ',
  A: 'ఆ',
  i: 'ఇ',
  ee: 'ఈ',
  I: 'ఈ',
  u: 'ఉ',
  oo: 'ఊ',
  U: 'ఊ',
  Ru: 'ఋ',
  e: 'ఎ',
  E: 'ఏ',
  ea: 'ఏ',
  ai: 'ఐ',
  o: 'ఒ',
  O: 'ఓ',
  au: 'ఔ',
  ou: 'ఔ',
  am: 'అం',
  aha: 'అః',
};

const gunintaluMap: Record<string, string> = {
  a: '',
  aa: 'ా',
  A: 'ా',
  i: 'ి',
  ee: 'ీ',
  I: 'ీ',
  u: 'ు',
  oo: 'ూ',
  U: 'ూ',
  Ru: 'ృ',
  e: 'ె',
  E: 'ే',
  ea: 'ే',
  ai: 'ై',
  o: 'ొ',
  O: 'ో',
  au: 'ౌ',
  ou: 'ౌ',
  am: 'ం',
  aha: 'ః',
};

const consonantsMap: Record<string, string> = {
  k: 'క',
  kh: 'ఖ',
  K: 'ఖ',
  g: 'గ',
  gh: 'ఘ',
  G: 'ఘ',
  ch: 'చ',
  Ch: 'ఛ',
  j: 'జ',
  jh: 'ఝ',
  J: 'ఝ',
  T: 'ట',
  Th: 'ఠ',
  D: 'డ',
  Dh: 'ఢ',
  N: 'ణ',
  t: 'త',
  th: 'థ',
  d: 'ద',
  dh: 'ధ',
  n: 'న',
  p: 'ప',
  f: 'ఫ',
  ph: 'ఫ',
  P: 'ఫ',
  b: 'బ',
  bh: 'భ',
  B: 'భ',
  m: 'మ',
  y: 'య',
  r: 'ర',
  R: 'ఱ',
  l: 'ల',
  L: 'ళ',
  v: 'వ',
  w: 'వ',
  sh: 'శ',
  Sh: 'ష',
  s: 'స',
  S: 'శ',
  h: 'హ',
  ksh: 'క్ష',
};

export function transliterateEnglishToTelugu(input: string): string {
  if (!input) return '';
  let result = '';
  let i = 0;
  const len = input.length;

  while (i < len) {
    // Check 3-char prefix
    const three = input.substring(i, i + 3);
    if (three === 'ksh') {
      result += 'క్ష';
      i += 3;
      continue;
    }

    // Check 2-char prefix
    const two = input.substring(i, i + 2);
    if (vowelsMap[two] && (i === 0 || input[i - 1] === ' ')) {
      result += vowelsMap[two];
      i += 2;
      continue;
    }
    if (consonantsMap[two]) {
      const base = consonantsMap[two];
      i += 2;
      // Check following vowel
      let matchedVowel = false;
      for (const vLen of [2, 1]) {
        const vKey = input.substring(i, i + vLen);
        if (gunintaluMap[vKey] !== undefined) {
          result += base + gunintaluMap[vKey];
          i += vLen;
          matchedVowel = true;
          break;
        }
      }
      if (!matchedVowel) {
        // Virama if followed by consonant or end
        if (i < len && /[a-zA-Z]/.test(input[i])) {
          result += base + '్';
        } else {
          result += base;
        }
      }
      continue;
    }

    // Check single char
    const one = input.substring(i, i + 1);
    if (vowelsMap[one] && (i === 0 || input[i - 1] === ' ')) {
      result += vowelsMap[one];
      i += 1;
      continue;
    }
    if (consonantsMap[one]) {
      const base = consonantsMap[one];
      i += 1;
      let matchedVowel = false;
      for (const vLen of [2, 1]) {
        const vKey = input.substring(i, i + vLen);
        if (gunintaluMap[vKey] !== undefined) {
          result += base + gunintaluMap[vKey];
          i += vLen;
          matchedVowel = true;
          break;
        }
      }
      if (!matchedVowel) {
        if (i < len && /[a-zA-Z]/.test(input[i])) {
          result += base + '్';
        } else {
          result += base;
        }
      }
      continue;
    }

    // Default passthrough
    result += one;
    i++;
  }

  return result;
}

export const TELUGU_LETTERS = {
  vowels: ['అ', 'ఆ', 'ఇ', 'ఈ', 'ఉ', 'ఊ', 'ఋ', 'ౠ', 'ఎ', 'ఏ', 'ఐ', 'ఒ', 'ఓ', 'ఔ', 'అం', 'అః'],
  consonants: [
    'క', 'ఖ', 'గ', 'ఘ', 'ఙ',
    'చ', 'ఛ', 'జ', 'ఝ', 'ఞ',
    'ట', 'ఠ', 'డ', 'ఢ', 'ణ',
    'త', 'థ', 'ద', 'ధ', 'న',
    'ప', 'ఫ', 'బ', 'భ', 'మ',
    'య', 'ర', 'ల', 'వ', 'శ', 'ష', 'స', 'హ', 'ళ', 'క్ష', 'ఱ'
  ],
  matras: ['ా', 'ి', 'ీ', 'ు', 'ూ', 'ృ', 'ె', 'ే', 'ై', 'ొ', 'ో', 'ౌ', 'ం', 'ః', '్'],
};
