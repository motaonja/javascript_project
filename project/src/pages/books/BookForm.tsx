import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-toastify';

interface Author {
  id: number;
  nom: string;
  prenom: string;
}

interface Category {
  id: number;
  nom: string;
}

interface BookFormData {
  titre: string;
  isbn: string;
  auteur_id: number;
  categorie_id: number;
  date_publication: string;
  nombre_pages: number;
  editeur: string;
  langue: string;
  resume: string;
  quantite_totale: number;
}

const initialFormData: BookFormData = {
  titre: '',
  isbn: '',
  auteur_id: 0,
  categorie_id: 0,
  date_publication: '',
  nombre_pages: 0,
  editeur: '',
  langue: '',
  resume: '',
  quantite_totale: 1
};

const BookForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;
  
  const [formData, setFormData] = useState<BookFormData>(initialFormData);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchAuthorsAndCategories();
    
    if (isEditMode) {
      fetchBook(parseInt(id));
    }
  }, [id, isEditMode]);

  const fetchAuthorsAndCategories = async () => {
    try {
      setLoading(true);
      const [authorsResponse, categoriesResponse] = await Promise.all([
        api.get('/auteurs'),
        api.get('/categories')
      ]);
      
      setAuthors(authorsResponse.data);
      setCategories(categoriesResponse.data);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      toast.error('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const fetchBook = async (bookId: number) => {
    try {
      setLoading(true);
      const response = await api.get(`/livres/${bookId}`);
      const bookData = response.data;
      
      // Format date to YYYY-MM-DD for input
      const formattedDate = bookData.date_publication ? new Date(bookData.date_publication).toISOString().split('T')[0] : '';
      
      setFormData({
        titre: bookData.titre || '',
        isbn: bookData.isbn || '',
        auteur_id: bookData.auteur_id || 0,
        categorie_id: bookData.categorie_id || 0,
        date_publication: formattedDate,
        nombre_pages: bookData.nombre_pages || 0,
        editeur: bookData.editeur || '',
        langue: bookData.langue || '',
        resume: bookData.resume || '',
        quantite_totale: bookData.quantite_totale || 1
      });
    } catch (error) {
      console.error('Erreur lors du chargement du livre:', error);
      toast.error('Erreur lors du chargement du livre');
      navigate('/books');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    // Convert numeric values
    const processedValue = type === 'number' ? parseInt(value) || 0 : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.titre || !formData.auteur_id || !formData.categorie_id) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }
    
    try {
      setIsSubmitting(true);
      
      if (isEditMode) {
        await api.put(`/livres/${id}`, formData);
        toast.success('Livre mis à jour avec succès');
      } else {
        await api.post('/livres', formData);
        toast.success('Livre ajouté avec succès');
      }
      
      navigate('/books');
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement du livre:', error);
      toast.error('Erreur lors de l\'enregistrement du livre');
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

  return (
    <div className="fade-in">
      <div className="flex items-center mb-8">
        <button 
          onClick={() => navigate('/books')}
          className="mr-4 p-2 rounded-full hover:bg-gray-100"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditMode ? 'Modifier un livre' : 'Ajouter un nouveau livre'}
        </h1>
      </div>

      <div className="card">
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Titre */}
              <div className="form-group md:col-span-2">
                <label htmlFor="titre" className="form-label">Titre *</label>
                <input
                  type="text"
                  id="titre"
                  name="titre"
                  value={formData.titre}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              
              {/* ISBN */}
              <div className="form-group">
                <label htmlFor="isbn" className="form-label">ISBN</label>
                <input
                  type="text"
                  id="isbn"
                  name="isbn"
                  value={formData.isbn}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              
              {/* Auteur */}
              <div className="form-group">
                <label htmlFor="auteur_id" className="form-label">Auteur *</label>
                <select
                  id="auteur_id"
                  name="auteur_id"
                  value={formData.auteur_id}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Sélectionner un auteur</option>
                  {authors.map(author => (
                    <option key={author.id} value={author.id}>
                      {author.prenom} {author.nom}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Catégorie */}
              <div className="form-group">
                <label htmlFor="categorie_id" className="form-label">Catégorie *</label>
                <select
                  id="categorie_id"
                  name="categorie_id"
                  value={formData.categorie_id}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Sélectionner une catégorie</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.nom}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Date de publication */}
              <div className="form-group">
                <label htmlFor="date_publication" className="form-label">Date de publication</label>
                <input
                  type="date"
                  id="date_publication"
                  name="date_publication"
                  value={formData.date_publication}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              
              {/* Nombre de pages */}
              <div className="form-group">
                <label htmlFor="nombre_pages" className="form-label">Nombre de pages</label>
                <input
                  type="number"
                  id="nombre_pages"
                  name="nombre_pages"
                  value={formData.nombre_pages}
                  onChange={handleChange}
                  className="form-input"
                  min="0"
                />
              </div>
              
              {/* Éditeur */}
              <div className="form-group">
                <label htmlFor="editeur" className="form-label">Éditeur</label>
                <input
                  type="text"
                  id="editeur"
                  name="editeur"
                  value={formData.editeur}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              
              {/* Langue */}
              <div className="form-group">
                <label htmlFor="langue" className="form-label">Langue</label>
                <input
                  type="text"
                  id="langue"
                  name="langue"
                  value={formData.langue}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              
              {/* Quantité */}
              <div className="form-group">
                <label htmlFor="quantite_totale" className="form-label">Quantité totale *</label>
                <input
                  type="number"
                  id="quantite_totale"
                  name="quantite_totale"
                  value={formData.quantite_totale}
                  onChange={handleChange}
                  className="form-input"
                  min="1"
                  required
                />
              </div>
              
              {/* Résumé */}
              <div className="form-group md:col-span-2">
                <label htmlFor="resume" className="form-label">Résumé</label>
                <textarea
                  id="resume"
                  name="resume"
                  value={formData.resume}
                  onChange={handleChange}
                  className="form-textarea"
                  rows={5}
                ></textarea>
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
              <button
                type="button"
                onClick={() => navigate('/books')}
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
                    {isEditMode ? 'Mise à jour...' : 'Ajout...'}
                  </>
                ) : (
                  isEditMode ? 'Mettre à jour' : 'Ajouter'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookForm;