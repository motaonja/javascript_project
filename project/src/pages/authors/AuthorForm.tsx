import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-toastify';

interface AuthorFormData {
  nom: string;
  prenom: string;
  date_naissance: string;
  nationalite: string;
}

const initialFormData: AuthorFormData = {
  nom: '',
  prenom: '',
  date_naissance: '',
  nationalite: ''
};

const AuthorForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;
  
  const [formData, setFormData] = useState<AuthorFormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      fetchAuthor(parseInt(id));
    }
  }, [id, isEditMode]);

  const fetchAuthor = async (authorId: number) => {
    try {
      setLoading(true);
      const response = await api.get(`/auteurs/${authorId}`);
      const authorData = response.data;
      
      // Format date to YYYY-MM-DD for input
      const formattedDate = authorData.date_naissance ? new Date(authorData.date_naissance).toISOString().split('T')[0] : '';
      
      setFormData({
        nom: authorData.nom || '',
        prenom: authorData.prenom || '',
        date_naissance: formattedDate,
        nationalite: authorData.nationalite || ''
      });
    } catch (error) {
      console.error('Erreur lors du chargement de l\'auteur:', error);
      toast.error('Erreur lors du chargement de l\'auteur');
      navigate('/authors');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nom || !formData.prenom) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }
    
    try {
      setIsSubmitting(true);
      
      if (isEditMode) {
        await api.put(`/auteurs/${id}`, formData);
        toast.success('Auteur mis à jour avec succès');
      } else {
        await api.post('/auteurs', formData);
        toast.success('Auteur ajouté avec succès');
      }
      
      navigate('/authors');
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement de l\'auteur:', error);
      toast.error('Erreur lors de l\'enregistrement de l\'auteur');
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
          onClick={() => navigate('/authors')}
          className="mr-4 p-2 rounded-full hover:bg-gray-100"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditMode ? 'Modifier un auteur' : 'Ajouter un nouvel auteur'}
        </h1>
      </div>

      <div className="card">
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nom */}
              <div className="form-group">
                <label htmlFor="nom" className="form-label">Nom *</label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              
              {/* Prénom */}
              <div className="form-group">
                <label htmlFor="prenom" className="form-label">Prénom *</label>
                <input
                  type="text"
                  id="prenom"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              
              {/* Date de naissance */}
              <div className="form-group">
                <label htmlFor="date_naissance" className="form-label">Date de naissance</label>
                <input
                  type="date"
                  id="date_naissance"
                  name="date_naissance"
                  value={formData.date_naissance}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              
              {/* Nationalité */}
              <div className="form-group">
                <label htmlFor="nationalite" className="form-label">Nationalité</label>
                <input
                  type="text"
                  id="nationalite"
                  name="nationalite"
                  value={formData.nationalite}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
              <button
                type="button"
                onClick={() => navigate('/authors')}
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

export default AuthorForm;