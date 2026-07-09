import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Trash, Clock, BookOpen, Tag, Users, Calendar, Hash, User, Building, Languages as Language } from 'lucide-react';
import ConfirmDialog from '../../components/ConfirmDialog';
import api from '../../services/api';
import { toast } from 'react-toastify';

interface Book {
  id: number;
  titre: string;
  isbn: string;
  auteur_id: number;
  auteur_nom: string;
  auteur_prenom: string;
  categorie_id: number;
  categorie_nom: string;
  date_publication: string;
  nombre_pages: number;
  editeur: string;
  langue: string;
  resume: string;
  quantite_disponible: number;
  quantite_totale: number;
}

const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (id) {
      fetchBook(parseInt(id));
    }
  }, [id]);

  const fetchBook = async (bookId: number) => {
    try {
      setLoading(true);
      const response = await api.get(`/livres/${bookId}`);
      setBook(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement du livre:', error);
      toast.error('Erreur lors du chargement du livre');
      navigate('/books');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBook = async () => {
    if (!book) return;

    try {
      setIsDeleting(true);
      await api.delete(`/livres/${book.id}`);
      toast.success('Livre supprimé avec succès');
      navigate('/books');
    } catch (error) {
      console.error('Erreur lors de la suppression du livre:', error);
      toast.error('Erreur lors de la suppression du livre');
    } finally {
      setIsDeleting(false);
      setDeleteDialogOpen(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Livre non trouvé</h2>
        <Link to="/books" className="btn-primary">
          Retour à la liste des livres
        </Link>
      </div>
    );
  }

  // Format date
  const formattedDate = new Date(book.date_publication).toLocaleDateString('fr-FR');

  return (
    <div className="fade-in">
      <div className="flex items-center mb-8">
        <button 
          onClick={() => navigate('/books')}
          className="mr-4 p-2 rounded-full hover:bg-gray-100"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 flex-grow">{book.titre}</h1>
        <div className="flex space-x-2">
          <Link to={`/books/edit/${book.id}`} className="btn-secondary flex items-center space-x-2">
            <Edit className="h-4 w-4" />
            <span>Modifier</span>
          </Link>
          <button 
            onClick={() => setDeleteDialogOpen(true)}
            className="btn-error flex items-center space-x-2"
          >
            <Trash className="h-4 w-4" />
            <span>Supprimer</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Book cover and status */}
        <div className="lg:col-span-1">
          <div className="card">
            <div className="bg-primary h-64 flex items-center justify-center">
              <BookOpen className="h-20 w-20 text-white" />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-primary mr-2" />
                  <span className="font-medium">Statut</span>
                </div>
                <span className={`badge ${book.quantite_disponible > 0 ? 'badge-success' : 'badge-error'}`}>
                  {book.quantite_disponible > 0 ? 'Disponible' : 'Indisponible'}
                </span>
              </div>
              <div className="text-center mt-6 border-t pt-6">
                <div className="text-3xl font-bold text-primary">{book.quantite_disponible}</div>
                <div className="text-sm text-gray-500">exemplaires disponibles sur {book.quantite_totale}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - Book details */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Détails du livre</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-start">
                <Hash className="h-5 w-5 text-gray-400 mr-2 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-gray-500">ISBN</div>
                  <div>{book.isbn}</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <User className="h-5 w-5 text-gray-400 mr-2 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-gray-500">Auteur</div>
                  <div>{book.auteur_prenom} {book.auteur_nom}</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <Tag className="h-5 w-5 text-gray-400 mr-2 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-gray-500">Catégorie</div>
                  <div>{book.categorie_nom}</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <Calendar className="h-5 w-5 text-gray-400 mr-2 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-gray-500">Date de publication</div>
                  <div>{formattedDate}</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <Building className="h-5 w-5 text-gray-400 mr-2 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-gray-500">Éditeur</div>
                  <div>{book.editeur}</div>
                </div>
              </div>
              
              <div className="flex items-start">
                <Language className="h-5 w-5 text-gray-400 mr-2 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-gray-500">Langue</div>
                  <div>{book.langue}</div>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-medium mb-4">Résumé</h3>
              <p className="text-gray-700 whitespace-pre-line">
                {book.resume || "Aucun résumé disponible pour ce livre."}
              </p>
            </div>
          </div>
        </div>
      </div>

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

export default BookDetails;