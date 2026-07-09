import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useNotifications } from '../../contexts/NotificationContext';
import api from '../../services/api';
import { toast } from 'react-toastify';

interface Book {
  id: number;
  titre: string;
  quantite_disponible: number;
}

interface Member {
  id: number;
  nom: string;
  prenom: string;
}

interface BorrowingFormData {
  livre_id: number;
  membre_id: number;
  date_retour_prevue: string;
}

const initialFormData: BorrowingFormData = {
  livre_id: 0,
  membre_id: 0,
  date_retour_prevue: ''
};

const BorrowingForm: React.FC = () => {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  
  const [formData, setFormData] = useState<BorrowingFormData>(initialFormData);
  const [books, setBooks] = useState<Book[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchBooksAndMembers();
  }, []);

  const fetchBooksAndMembers = async () => {
    try {
      setLoading(true);
      const [booksResponse, membersResponse] = await Promise.all([
        api.get('/livres'),
        api.get('/membres')
      ]);
      
      setBooks(booksResponse.data.filter((book: Book) => book.quantite_disponible > 0));
      setMembers(membersResponse.data);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      toast.error('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.livre_id || !formData.membre_id || !formData.date_retour_prevue) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }
    
    try {
      setIsSubmitting(true);
      await api.post('/emprunts', formData);
      
      // Trouver les détails du livre et du membre pour la notification
      const selectedBook = books.find(book => book.id === parseInt(formData.livre_id.toString()));
      const selectedMember = members.find(member => member.id === parseInt(formData.membre_id.toString()));
      
      if (selectedBook && selectedMember) {
        // Ajouter une notification
        addNotification({
          type: 'emprunt',
          message: `Emprunt du livre "${selectedBook.titre}" par ${selectedMember.prenom} ${selectedMember.nom}`,
          data: {
            user: `${selectedMember.prenom} ${selectedMember.nom}`,
            book: selectedBook.titre
          }
        });
      }
      
      toast.success('Emprunt créé avec succès');
      navigate('/borrowings');
    } catch (error) {
      console.error('Erreur lors de la création de l\'emprunt:', error);
      toast.error('Erreur lors de la création de l\'emprunt');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Calculate minimum date (today) and maximum date (today + 30 days)
  const today = new Date();
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 30);

  return (
    <div className="fade-in">
      <div className="flex items-center mb-8">
        <button 
          onClick={() => navigate('/borrowings')}
          className="mr-4 p-2 rounded-full hover:bg-gray-100"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          Créer un nouvel emprunt
        </h1>
      </div>

      <div className="card">
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Livre */}
              <div className="form-group">
                <label htmlFor="livre_id" className="form-label">Livre *</label>
                <select
                  id="livre_id"
                  name="livre_id"
                  value={formData.livre_id}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Sélectionner un livre</option>
                  {books.map(book => (
                    <option key={book.id} value={book.id}>
                      {book.titre} ({book.quantite_disponible} disponible{book.quantite_disponible > 1 ? 's' : ''})
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Membre */}
              <div className="form-group">
                <label htmlFor="membre_id" className="form-label">Membre *</label>
                <select
                  id="membre_id"
                  name="membre_id"
                  value={formData.membre_id}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Sélectionner un membre</option>
                  {members.map(member => (
                    <option key={member.id} value={member.id}>
                      {member.prenom} {member.nom}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Date de retour prévue */}
              <div className="form-group">
                <label htmlFor="date_retour_prevue" className="form-label">Date de retour prévue *</label>
                <input
                  type="date"
                  id="date_retour_prevue"
                  name="date_retour_prevue"
                  value={formData.date_retour_prevue}
                  onChange={handleChange}
                  className="form-input"
                  min={today.toISOString().split('T')[0]}
                  max={maxDate.toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
              <button
                type="button"
                onClick={() => navigate('/borrowings')}
                className="btn-outline"
                disabled={isSubmitting}
              >
                Annuler
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Création...
                  </>
                ) : (
                  'Créer l\'emprunt'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BorrowingForm;