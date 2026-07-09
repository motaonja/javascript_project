import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-toastify';

interface MemberFormData {
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  adresse: string;
}

const initialFormData: MemberFormData = {
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  adresse: ''
};

const MemberForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;
  
  const [formData, setFormData] = useState<MemberFormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      fetchMember(parseInt(id));
    }
  }, [id, isEditMode]);

  const fetchMember = async (memberId: number) => {
    try {
      setLoading(true);
      const response = await api.get(`/membres/${memberId}`);
      setFormData({
        nom: response.data.nom || '',
        prenom: response.data.prenom || '',
        email: response.data.email || '',
        telephone: response.data.telephone || '',
        adresse: response.data.adresse || ''
      });
    } catch (error) {
      console.error('Erreur lors du chargement du membre:', error);
      toast.error('Erreur lors du chargement du membre');
      navigate('/members');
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
    
    if (!formData.nom || !formData.prenom || !formData.email) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }
    
    try {
      setIsSubmitting(true);
      
      if (isEditMode) {
        await api.put(`/membres/${id}`, formData);
        toast.success('Membre mis à jour avec succès');
      } else {
        await api.post('/membres', formData);
        toast.success('Membre ajouté avec succès');
      }
      
      navigate('/members');
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement du membre:', error);
      toast.error('Erreur lors de l\'enregistrement du membre');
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
          onClick={() => navigate('/members')}
          className="mr-4 p-2 rounded-full hover:bg-gray-100"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditMode ? 'Modifier un membre' : 'Ajouter un nouveau membre'}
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
              
              {/* Email */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              
              {/* Téléphone */}
              <div className="form-group">
                <label htmlFor="telephone" className="form-label">Téléphone</label>
                <input
                  type="tel"
                  id="telephone"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              
              {/* Adresse */}
              <div className="form-group md:col-span-2">
                <label htmlFor="adresse" className="form-label">Adresse</label>
                <textarea
                  id="adresse"
                  name="adresse"
                  value={formData.adresse}
                  onChange={handleChange}
                  className="form-textarea"
                  rows={3}
                ></textarea>
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
              <button
                type="button"
                onClick={() => navigate('/members')}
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

export default MemberForm;