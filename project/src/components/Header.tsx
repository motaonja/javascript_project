import React, { useState, useEffect } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import NotificationDropdown from './NotificationDropdown';
import api from '../services/api';

interface HeaderProps {
  toggleSidebar: () => void;
}

interface SearchResult {
  id: number;
  type: 'book' | 'author' | 'member';
  title: string;
  subtitle?: string;
  url: string;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      if (searchQuery.trim().length > 2) {
        performSearch(searchQuery);
      } else {
        setSearchResults([]);
        setShowResults(false);
      }
    }, 300);

    return () => clearTimeout(delayedSearch);
  }, [searchQuery]);

  const performSearch = async (query: string) => {
    try {
      setIsSearching(true);
      const [booksResponse, authorsResponse, membersResponse] = await Promise.all([
        api.get(`/livres?search=${encodeURIComponent(query)}`),
        api.get(`/auteurs?search=${encodeURIComponent(query)}`),
        api.get(`/membres?search=${encodeURIComponent(query)}`)
      ]);

      const results: SearchResult[] = [];

      // Add books
      booksResponse.data.slice(0, 3).forEach((book: any) => {
        results.push({
          id: book.id,
          type: 'book',
          title: book.titre,
          subtitle: `${book.auteur_prenom} ${book.auteur_nom}`,
          url: `/books/${book.id}`
        });
      });

      // Add authors
      authorsResponse.data.slice(0, 3).forEach((author: any) => {
        results.push({
          id: author.id,
          type: 'author',
          title: `${author.prenom} ${author.nom}`,
          subtitle: 'Auteur',
          url: `/authors/edit/${author.id}`
        });
      });

      // Add members
      membersResponse.data.slice(0, 3).forEach((member: any) => {
        results.push({
          id: member.id,
          type: 'member',
          title: `${member.prenom} ${member.nom}`,
          subtitle: member.email,
          url: `/members/edit/${member.id}`
        });
      });

      setSearchResults(results);
      setShowResults(true);
    } catch (error) {
      console.error('Erreur lors de la recherche:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleResultClick = (result: SearchResult) => {
    navigate(result.url);
    setSearchQuery('');
    setShowResults(false);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setShowResults(false);
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'book':
        return '📚';
      case 'author':
        return '✍️';
      case 'member':
        return '👤';
      default:
        return '🔍';
    }
  };

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 bg-white border-b border-gray-200 shadow-sm">
      {/* Left: Menu button (mobile only) and search */}
      <div className="flex items-center flex-1">
        <button
          className="lg:hidden p-2 mr-2 text-gray-500 rounded-md hover:bg-gray-100 hover:text-gray-600 focus:outline-none"
          onClick={toggleSidebar}
        >
          <Menu className="h-6 w-6" />
        </button>

        <div className="max-w-lg w-full lg:max-w-xs relative hidden md:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
            placeholder="Rechercher livres, auteurs, membres..."
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
            </button>
          )}

          {/* Search Results Dropdown */}
          {showResults && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-96 overflow-y-auto">
              {isSearching ? (
                <div className="p-4 text-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto"></div>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="py-2">
                  {searchResults.map((result) => (
                    <button
                      key={`${result.type}-${result.id}`}
                      onClick={() => handleResultClick(result)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center space-x-3"
                    >
                      <span className="text-lg">{getResultIcon(result.type)}</span>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 truncate">{result.title}</div>
                        {result.subtitle && (
                          <div className="text-sm text-gray-500 truncate">{result.subtitle}</div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-gray-500">
                  Aucun résultat trouvé pour "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Notifications and profile */}
      <div className="flex items-center space-x-4">
        <NotificationDropdown />

        <div className="flex items-center">
          <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center">
            <span className="font-medium text-sm">M</span>
          </div>
          <span className="ml-2 text-sm font-medium text-gray-700 hidden md:block">
            Maminiaina
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;