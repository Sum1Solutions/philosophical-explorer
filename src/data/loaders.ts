import { Tradition } from '../types';

// Import JSON data
import traditionsData from './json/traditions.json';
import sourcesData from './json/sources.json';

// Type definitions for source links
export interface SourceLink {
  name: string;
  url: string;
  description: string;
  source: 'archive.org' | 'wikisource' | 'sacred-texts' | 'perseus' | 'gutenberg' | 'dharmanet' | 'other';
  language?: string;
  translation?: string;
}

// Data loading functions
export const loadTraditions = (): Tradition[] => {
  return traditionsData as unknown as Tradition[];
};

export const loadSources = (): Record<string, SourceLink[]> => {
  return sourcesData as unknown as Record<string, SourceLink[]>;
};

// Helper function to get source links for a specific text
export const resolveSourceLinks = (textName: string, catalog: Record<string, SourceLink[]>): SourceLink[] => {
  const normalize = (name: string) => name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const query = normalize(textName);
  if (!query) return [];
  if (catalog[textName]) return catalog[textName];
  const entries = Object.entries(catalog);
  const exact = entries.filter(([key]) => normalize(key) === query);
  if (exact.length === 1) return exact[0][1];
  if (exact.length > 1) return [];
  const related = entries.filter(([key]) => normalize(key).includes(query) || query.includes(normalize(key)));
  // Ambiguity is a missing mapping to review, not permission to pick the first text.
  return related.length === 1 ? related[0][1] : [];
};
export const getSourceLinks = (textName: string): SourceLink[] => resolveSourceLinks(textName, loadSources());

// Function to get tradition by ID
export const getTraditionById = (id: string): Tradition | undefined => {
  const traditions = loadTraditions();
  return traditions.find(tradition => tradition.id === id);
};

// Function to get traditions by category
export const getTraditionsByCategory = (category: string): Tradition[] => {
  const traditions = loadTraditions();
  return traditions.filter(tradition => tradition.category === category);
};

// Function to search traditions
export const searchTraditions = (searchTerm: string): Tradition[] => {
  const traditions = loadTraditions();
  const normalizedSearch = searchTerm.toLowerCase();
  
  return traditions.filter(tradition =>
    tradition.name.toLowerCase().includes(normalizedSearch) ||
    tradition.category.toLowerCase().includes(normalizedSearch) ||
    tradition.keyFigures.some(figure => figure.toLowerCase().includes(normalizedSearch)) ||
    tradition.primaryTexts.some(text => {
      const textString = typeof text === 'string' ? text : text.title;
      return textString.toLowerCase().includes(normalizedSearch);
    })
  );
};

// Export the loaded data for backward compatibility
export const traditions = loadTraditions();
export const sourceLinks = loadSources();