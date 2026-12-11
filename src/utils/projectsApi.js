const SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vRcsa9Okg-SrLxRZzia9f0O_yN_JKmZW-cMCIyTcejkpX7WgT60IKWJGawExeEywUcOAM5jIgajplEi/pub?output=csv';

export const PROJECT_IMAGE_FALLBACK =
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60';

export function resolveImageUrl(url) {
  if (!url) return PROJECT_IMAGE_FALLBACK;

  if (url.includes('drive.google.com')) {
    let idMatch = url.match(/id=([a-zA-Z0-9_-]+)/);
    if (idMatch && idMatch[1]) {
      return `https://lh3.googleusercontent.com/d/${idMatch[1]}`;
    }

    idMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (idMatch && idMatch[1]) {
      return `https://lh3.googleusercontent.com/d/${idMatch[1]}`;
    }
  }

  return url;
}

export function parseProjectsCSV(text) {
  const lines = text.split('\n').filter((line) => line.trim() !== '');
  if (lines.length < 2) return [];

  const headers = lines[0]
    .split(',')
    .map((h) => h.trim().replace(/^"|"$/g, '').toLowerCase());

  const result = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    const row = [];
    let inQuote = false;
    let currentCell = '';

    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      if (char === '"') {
        inQuote = !inQuote;
      } else if (char === ',' && !inQuote) {
        row.push(currentCell.trim());
        currentCell = '';
      } else {
        currentCell += char;
      }
    }
    row.push(currentCell.trim());

    const obj = {};
    headers.forEach((h, index) => {
      let val = row[index] || '';
      val = val.replace(/^"|"$/g, '').replace(/""/g, '"');

      if (h.includes('name') || h.includes('tên') || h.includes('duan')) {
        obj.title = val;
      } else if (h.includes('desc') || h.includes('mô tả') || h.includes('noidung')) {
        obj.description = val;
      } else if (
        h.includes('img') ||
        h.includes('ảnh') ||
        h.includes('hinh') ||
        h.includes('picture') ||
        h.includes('thumb')
      ) {
        obj.image = val;
      } else if (h.includes('cat') || h.includes('loại') || h.includes('type')) {
        obj.category = val.toLowerCase();
      } else if (h.includes('tag') || h.includes('thẻ')) {
        obj.tags = val
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean);
      } else if (h.includes('link') || h.includes('liên kết')) {
        obj.link = val;
      }
    });

    if (obj.title) {
      result.push({
        id: `${obj.title}-${i}`,
        title: obj.title,
        description: obj.description || '',
        image: resolveImageUrl(obj.image),
        category: obj.category || 'other',
        tags: obj.tags || [],
        link: obj.link || '#',
      });
    }
  }

  return result;
}

export async function fetchProjectsFromSheet(signal) {
  const response = await fetch(SHEET_CSV_URL, { signal });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const csvText = await response.text();
  return parseProjectsCSV(csvText);
}
