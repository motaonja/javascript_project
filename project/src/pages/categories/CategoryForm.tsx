import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-toastify';

interface CategoryFormData {
  nom: string;
  description: string;
}

const initialFormData: CategoryFormData = {
  nom: '',
  description: ''
};

const CategoryForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;
  
  const [formData, setFormData] = useState<CategoryFormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      fetchCategory(parseInt(id));
    }
  }, [id, isEditMode]);

  const fetchCategory = async (categoryId: number) => {
    try {
      setLoading(true);
      const response = await api.get(`/categories/${categoryId}`);
      setFormData({
        nom: response.data.nom || '',
        description: response.data.description || ''
      });
    } catch (error) {
      console.error('Erreur lors du chargement de la catégorie:', error);
      toast.error('Erreur lors du chargement de la catégorie');
      navigate('/categories');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nom) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }
    
    try {
      setIsSubmitting(true);
      
      if (isEditMode) {
        await api.put(`/categories/${id}`, formData);
        toast.success('Catégorie mise à jour avec succès');
      } else {
        await api.post('/categories', formData);
        toast.success('Catégorie ajoutée avec succès');
      }
      
      navigate('/categories');
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement de la catégorie:', error);
      toast.error('Erreur lors de l\'enregistrement de la catégorie');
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
          onClick={() => navigate('/categories')}
          className="mr-4 p-2 rounded-full hover:bg-gray-100"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditMode ? 'Modifier une catégorie' : 'Ajouter une nouvelle catégorie'}
        </h1>
      </div>

      <div className="card">
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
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
              
              {/* Description */}
              <div className="form-group">
                <label htmlFor="description" className="form-label">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="form-textarea"
                  rows={4}
                ></textarea>
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
              <button
                type="button"
                onClick={() => navigate('/categories')}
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

export default CategoryForm;