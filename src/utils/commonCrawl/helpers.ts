export function chunkArray<T>(array: T[], chunkSize: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    chunks.push(array.slice(i, i + chunkSize));
  }
  return chunks;
}

export function sortCrawlIdsByDate(crawlIds: string[]): string[] {
  return crawlIds.sort((a, b) => {
    // Extract year and week from format CC-MAIN-YYYY-WW
    const parseId = (id: string) => {
      const parts = id.split('-');
      if (parts.length >= 4) {
        const year = parseInt(parts[2] || '0');
        const week = parseInt(parts[3] || '0');
        return { year, week };
      }
      return { year: 0, week: 0 };
    };

    const aDate = parseId(a);
    const bDate = parseId(b);

    // Sort by year descending, then week descending
    if (bDate.year !== aDate.year) {
      return bDate.year - aDate.year;
    }
    return bDate.week - aDate.week;
  });
}
