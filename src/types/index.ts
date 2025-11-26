export interface Category {
  id: string;
  name: string;
  created_at?: string;
}

export interface Show {
  id: string;
  title: string;
  synopsis: string;
  poster_url: string;
  category_id: string;
  created_at?: string;
}

export interface Chapter {
  id: string;
  show_id: string;
  chapter_number: number;
  title: string;
  created_at?: string;
}

export interface ShowWithChapters extends Show {
  chapters: Chapter[];
}

