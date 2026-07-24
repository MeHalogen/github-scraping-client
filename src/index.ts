export async function scrapeRepo(owner: string, repo: string) {
  if (!owner || !repo) throw new Error('Owner and repo parameters are required');
  const url = `https://github.com/${owner}/${repo}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
  });
  if (!res.ok) throw new Error(`Failed to fetch repo page: ${res.status}`);
  const html = await res.text();

  const starsMatch = html.match(/id="repo-stars-counter-star"[^>]*>([\d.,\s\w]+)</);
  const forksMatch = html.match(/id="repo-network-counter"[^>]*>([\d.,\s\w]+)</);
  
  const parseNum = (str: string) => {
    if (!str) return 0;
    const clean = str.trim().toLowerCase().replace(/,/g, '');
    if (clean.endsWith('k')) return parseFloat(clean) * 1000;
    if (clean.endsWith('m')) return parseFloat(clean) * 1000000;
    return parseInt(clean, 10) || 0;
  };

  return {
    stars: parseNum(starsMatch ? starsMatch[1] : '0'),
    forks: parseNum(forksMatch ? forksMatch[1] : '0')
  };
}