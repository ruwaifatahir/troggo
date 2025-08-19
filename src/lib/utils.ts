export function filterByTimeISO(
    articles: any[],
    lookbackSeconds: number
  ): any[] {
    const now = new Date();
    const cutoffTime = now.getTime() - lookbackSeconds * 1000;
  
    return articles.filter((article) => {
      const publishedAt = article.publishedAt;
      if (!publishedAt) return false;
  
      try {
        const publishedDate = new Date(publishedAt);
        return publishedDate.getTime() >= cutoffTime;
      } catch (error) {
        // If date parsing fails, exclude the article
        return false;
      }
    });
  }
  
  export const isUrl = (source: string) => {
    return source.startsWith("http") || source.startsWith("https");
  };
  