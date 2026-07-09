import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Edit, Trash } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import ConfirmDialog from '../../components/ConfirmDialog';
import BookCard from '../../components/BookCard';
import api from '../../services/api';
import { toast } from 'react-toastify';

interface Book {
  id: number;
  titre: string;
  isbn: string;
  auteur_nom: string;
  auteur_prenom: string;
  categorie_nom: string;
  date_publication: string;
  editeur: string;
  langue: string;
  quantite_disponible: number;
  quantite_totale: number;
}

const BooksList: React.FC = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await api.get('/livres');
      setBooks(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des livres:', error);
      toast.error('Erreur lors du chargement des livres');
    } finally {
      setLoading(false);
    }
  };

  const handleViewBook = (bookId: number) => {
    navigate(`/books/${bookId}`);
  };

  const handleEditBook = (bookId: number) => {
    navigate(`/books/edit/${bookId}`);
  };

  const openDeleteDialog = (bookId: number) => {
    setBookToDelete(bookId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteBook = async () => {
    if (!bookToDelete) return;

    try {
      setIsDeleting(true);
      await api.delete(`/livres/${bookToDelete}`);
      setBooks(books.filter(book => book.id !== bookToDelete));
      toast.success('Livre supprimé avec succès');
    } catch (error) {
      console.error('Erreur lors de la suppression du livre:', error);
      toast.error('Erreur lors de la suppression du livre');
    } finally {
      setIsDeleting(false);
      setDeleteDialogOpen(false);
      setBookToDelete(null);
    }
  };

  const columns = [
    {
      id: 'titre',
      header: 'Titre',
      accessor: (book: Book) => <span className="font-medium text-gray-900">{book.titre}</span>,
    },
    {
      id: 'auteur',
      header: 'Auteur',
      accessor: (book: Book) => `${book.auteur_prenom} ${book.auteur_nom}`,
    },
    {
      id: 'categorie',
      header: 'Catégorie',
      accessor: (book: Book) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
          {book.categorie_nom}
        </span>
      ),
    },
    {
      id: 'disponibilite',
      header: 'Disponibilité',
      accessor: (book: Book) => (
        <span>
          {book.quantite_disponible} / {book.quantite_totale}
        </span>
      ),
    },
  ];

  const actions = [
    {
      label: 'Voir',
      icon: <Eye className="h-4 w-4" />,
      onClick: (book: Book) => handleViewBook(book.id),
      color: 'text-blue-600 hover:text-blue-800',
    },
    {
      label: 'Modifier',
      icon: <Edit className="h-4 w-4" />,
      onClick: (book: Book) => handleEditBook(book.id),
      color: 'text-yellow-600 hover:text-yellow-800',
    },
    {
      label: 'Supprimer',
      icon: <Trash className="h-4 w-4" />,
      onClick: (book: Book) => openDeleteDialog(book.id),
      color: 'text-red-600 hover:text-red-800',
    },
  ];

  return (
    <div className="fade-in">
      <PageHeader
        title="Livres"
        subtitle="Gérez votre collection de livres"
        addButton={{ label: 'Ajouter un livre', to: '/books/new' }}
      >
        <div className="flex space-x-2">
          <button
            className={`px-3 py-2 rounded-md ${
              viewMode === 'table' ? 'bg-gray-200' : 'bg-white'
            }`}
            onClick={() => setViewMode('table')}
          >
            Liste
          </button>
          <button
            className={`px-3 py-2 rounded-md ${
              viewMode === 'grid' ? 'bg-gray-200' : 'bg-white'
            }`}
            onClick={() => setViewMode('grid')}
          >
            Grille
          </button>
        </div>
      </PageHeader>

      {viewMode === 'table' ? (
        <DataTable
          columns={columns}
          data={books}
          actions={actions}
          isLoading={loading}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
          {loading ? (
            <div className="col-span-full flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : books.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-500">
              Aucun livre disponible
            </div>
          ) : (
            books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))
          )}
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        title="Supprimer le livre"
        message="Êtes-vous sûr de vouloir supprimer ce livre ? Cette action est irréversible."
        confirmText="Supprimer"
        cancelText="Annuler"
        onConfirm={handleDeleteBook}
        onCancel={() => setDeleteDialogOpen(false)}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default BooksList;