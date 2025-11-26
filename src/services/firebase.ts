import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore, collection, getDocs, query, where, orderBy, doc, getDoc, QueryConstraint } from 'firebase/firestore';
import { Category, Show, Chapter, ShowWithChapters } from '../types';

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '',
};

// Initialize Firebase
let app: FirebaseApp;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

// Initialize Firestore
export const db: Firestore = getFirestore(app);

// Helper functions for common queries
export const getCategories = async (): Promise<Category[]> => {
  try {
    const categoriesRef = collection(db, 'categories');
    const q = query(categoriesRef, orderBy('name', 'asc'));
    const querySnapshot = await getDocs(q);
    
    const categories: Category[] = [];
    querySnapshot.forEach((doc) => {
      categories.push({
        id: doc.id,
        ...doc.data(),
      } as Category);
    });

    return categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

export const getShowsByCategory = async (categoryId: string): Promise<Show[]> => {
  try {
    const showsRef = collection(db, 'shows');
    const q = query(
      showsRef,
      where('category_id', '==', categoryId),
      orderBy('title', 'asc')
    );
    const querySnapshot = await getDocs(q);
    
    const shows: Show[] = [];
    querySnapshot.forEach((doc) => {
      shows.push({
        id: doc.id,
        ...doc.data(),
      } as Show);
    });

    return shows;
  } catch (error) {
    console.error('Error fetching shows by category:', error);
    throw error;
  }
};

export const getShowById = async (showId: string): Promise<Show | null> => {
  try {
    const showRef = doc(db, 'shows', showId);
    const showSnap = await getDoc(showRef);
    
    if (!showSnap.exists()) {
      return null;
    }

    return {
      id: showSnap.id,
      ...showSnap.data(),
    } as Show;
  } catch (error) {
    console.error('Error fetching show by id:', error);
    throw error;
  }
};

export const getChaptersByShowId = async (showId: string): Promise<Chapter[]> => {
  try {
    const chaptersRef = collection(db, 'chapters');
    const q = query(
      chaptersRef,
      where('show_id', '==', showId),
      orderBy('chapter_number', 'asc')
    );
    const querySnapshot = await getDocs(q);
    
    const chapters: Chapter[] = [];
    querySnapshot.forEach((doc) => {
      chapters.push({
        id: doc.id,
        ...doc.data(),
      } as Chapter);
    });

    return chapters;
  } catch (error) {
    console.error('Error fetching chapters by show id:', error);
    throw error;
  }
};

export const getShowWithChapters = async (showId: string): Promise<ShowWithChapters | null> => {
  const show = await getShowById(showId);
  if (!show) {
    return null;
  }

  const chapters = await getChaptersByShowId(showId);

  return {
    ...show,
    chapters,
  };
};

