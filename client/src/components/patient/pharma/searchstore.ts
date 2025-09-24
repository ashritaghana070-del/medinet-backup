
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Product } from './cartStore';

interface SearchStore {
  searchTerm: string;
  searchResults: Product[];
  isSearching: boolean;
  recentSearches: string[];
  setSearchTerm: (term: string) => void;
  performSearch: (term: string) => void;
  clearSearch: () => void;
  addRecentSearch: (term: string) => void;
}

// Mock product data for search
const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Paracetamol 500mg',
    brand: 'HealthCare Plus',
    price: 12.99,
    originalPrice: 15.99,
    image: '/api/placeholder/300/300',
    inStock: true
  },
  {
    id: 2,
    name: 'Vitamin D3 1000 IU',
    brand: 'NutriWell',
    price: 24.50,
    originalPrice: 29.99,
    image: '/api/placeholder/300/300',
    inStock: true
  },
  {
    id: 3,
    name: 'Ibuprofen 200mg',
    brand: 'PainRelief Co.',
    price: 8.75,
    image: '/api/placeholder/300/300',
    inStock: true,
    prescription: true
  },
  {
    id: 4,
    name: 'Omega-3 Fish Oil',
    brand: 'Marine Health',
    price: 34.99,
    originalPrice: 42.99,
    image: '/api/placeholder/300/300',
    inStock: true
  },
  {
    id: 5,
    name: 'Antiseptic Cream',
    brand: 'FirstAid Pro',
    price: 6.99,
    image: '/api/placeholder/300/300',
    inStock: true
  },
  {
    id: 6,
    name: 'Cough Syrup',
    brand: 'ThroatCare',
    price: 15.49,
    originalPrice: 18.99,
    image: '/api/placeholder/300/300',
    inStock: true
  }
];

export const useSearchStore = create<SearchStore>()(
  persist(
    (set, get) => ({
      searchTerm: '',
      searchResults: [],
      isSearching: false,
      recentSearches: [],
      
      setSearchTerm: (term) => {
        console.log('Setting search term:', term);
        set({ searchTerm: term });
      },
      
      performSearch: (term) => {
        console.log('Performing search for:', term);
        set({ isSearching: true });
        
        // Simulate API call delay
        setTimeout(() => {
          const results = mockProducts.filter(product =>
            product.name.toLowerCase().includes(term.toLowerCase()) ||
            product.brand.toLowerCase().includes(term.toLowerCase())
          );
          
          console.log('Search results:', results);
          set({ 
            searchResults: results, 
            isSearching: false,
            searchTerm: term
          });
          
          if (term.trim()) {
            get().addRecentSearch(term);
          }
        }, 300);
      },
      
      clearSearch: () => {
        console.log('Clearing search');
        set({ searchTerm: '', searchResults: [] });
      },
      
      addRecentSearch: (term) => {
        const recent = get().recentSearches;
        const filtered = recent.filter(search => search !== term);
        const newRecent = [term, ...filtered].slice(0, 5);
        console.log('Adding recent search:', term, 'New list:', newRecent);
        set({ recentSearches: newRecent });
      }
    }),
    {
      name: 'wellify-search-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
