import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Hash, Users, Languages as Language } from 'lucide-react';

interface BookCardProps {
  book: {
    id: number;
    titre: string;
    auteur_nom?: string;
    auteur_prenom?: string;
    categorie_nom?: string;
    isbn?: string;
    date_publication?: string;
    editeur?: string;
    langue?: string;
    quantite_disponible?: number;
    quantite_totale?: number;
  };
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  // Generate a random book cover color
  const colors = ['primary', 'secondary', 'accent', 'blue-500', 'purple-500', 'emerald-500'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  return (
    <div className="card h-full flex flex-col">
      {/* Book cover */}
      <div className={`bg-${randomColor} h-48 relative`}>
        <div className="absolute inset-0 flex items-center justify-center text-white">
          <div className="text-center p-4">
            <BookOpen className="mx-auto h-10 w-10 mb-2" />
            <h3 className="font-bold truncate max-w-xs">{book.titre}</h3>
            {book.auteur_prenom && book.auteur_nom && (
              <p className="text-sm opacity-90">
                {book.auteur_prenom} {book.auteur_nom}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Book info */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-bold text-lg truncate mb-2">{book.titre}</h3>
        
        {book.auteur_prenom && book.auteur_nom && (
          <p className="text-sm text-gray-700 mb-1">
            Par {book.auteur_prenom} {book.auteur_nom}
          </p>
        )}

        {book.categorie_nom && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary mb-3">
            {book.categorie_nom}
          </span>
        )}

        <div className="space-y-2 text-sm text-gray-600 flex-grow">
          {book.isbn && (
            <div className="flex items-center">
              <Hash className="h-4 w-4 mr-2" />
              <span>{book.isbn}</span>
            </div>
          )}
          
          {book.date_publication && (
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              <span>{new Date(book.date_publication).getFullYear()}</span>
            </div>
          )}
          
          {book.langue && (
            <div className="flex items-center">
              <Language className="h-4 w-4 mr-2" />
              <span>{book.langue}</span>
            </div>
          )}
          
          {(book.quantite_disponible !== undefined && book.quantite_totale !== undefined) && (
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-2" />
              <span>
                {book.quantite_disponible} / {book.quantite_totale} disponibles
              </span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <Link to={`/books/${book.id}`} className="btn-primary w-full text-center">
            Voir les détails
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookCard;