// Use direct API URL for server-side rendering
const API_BASE = typeof window === 'undefined' 
  ? 'https://restxdb.onrender.com/api'
  : '/api';

export async function fetchAPI(endpoint: string, options?: RequestInit) {
  const url = `${API_BASE}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Fetch Error:', error);
    throw error;
  }
}

export const api = {
  getForYou: (page: number = 1) => 
    fetchAPI(`/foryou/${page}?lang=in`),
  
  getNewReleases: (page: number = 1, pageSize: number = 10) => 
    fetchAPI(`/new/${page}?lang=in&pageSize=${pageSize}`),
  
  getRanking: (page: number = 1) => 
    fetchAPI(`/rank/${page}?lang=in`),
  
  getClassify: (genreId?: string, page: number = 1, sort: number = 1) => {
    const params = new URLSearchParams({ lang: 'in', pageNo: page.toString(), sort: sort.toString() });
    if (genreId) params.append('genre', genreId);
    return fetchAPI(`/classify?${params.toString()}`);
  },
  
  search: (keyword: string, page: number = 1) => 
    fetchAPI(`/search/${encodeURIComponent(keyword)}/${page}?lang=in`),
  
  getSuggestions: (keyword: string) => 
    fetchAPI(`/suggest/${encodeURIComponent(keyword)}?lang=in`),
  
  getChapters: (bookId: string) => 
    fetchAPI(`/chapters/${bookId}?lang=in`),
  
  getVideoUrl: async (bookId: string, chapterIndex: number) => {
    try {
      return await fetchAPI(`/watch/${bookId}/${chapterIndex}?lang=in&source=search_result`);
    } catch (error) {
      return await fetchAPI('/watch/player?lang=in', {
        method: 'POST',
        body: JSON.stringify({ bookId, chapterIndex, lang: 'in' }),
      });
    }
  },
};
