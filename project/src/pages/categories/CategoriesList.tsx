import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import ConfirmDialog from '../../components/ConfirmDialog';
import api from '../../services/api';
import { toast } from 'react-toastify';

interface Category {
  id: number;
  nom: string;
  description: string;
}

const CategoriesList: React.FC = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await api.get('/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des catégories:', error);
      toast.error('Erreur lors du chargement des catégories');
    } finally {
      setLoading(false);
    }
  };

  const handleEditCategory = (categoryId: number) => {
    navigate(`/categories/edit/${categoryId}`);
  };

  const openDeleteDialog = (categoryId: number) => {
    setCategoryToDelete(categoryId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteCategory = async () => {
    if (!categoryToDelete) return;

    try {
      setIsDeleting(true);
      await api.delete(`/categories/${categoryToDelete}`);
      setCategories(categories.filter(category => category.id !== categoryToDelete));
      toast.success('Catégorie supprimée avec succès');
    } catch (error) {
      console.error('Erreur lors de la suppression de la catégorie:', error);
      toast.error('Erreur lors de la suppression de la catégorie');
    } finally {
      setIsDeleting(false);
      setDeleteDialogOpen(false);
      setCategoryToDelete(null);
    }
  };

  const columns = [
    {
      id: 'nom',
      header: 'Nom',
      accessor: (category: Category) => (
        <span className="font-medium text-gray-900">{category.nom}</span>
      ),
    },
    {
      id: 'description',
      header: 'Description',
      accessor: (category: Category) => category.description || '-',
    },
  ];

  const actions = [
    {
      label: 'Modifier',
      icon: <Edit className="h-4 w-4" />,
      onClick: (category: Category) => handleEditCategory(category.id),
      color: 'text-yellow-600 hover:text-yellow-800',
    },
    {
      label: 'Supprimer',
      icon: <Trash className="h-4 w-4" />,
      onClick: (category: Category) => openDeleteDialog(category.id),
      color: 'text-red-600 hover:text-red-800',
    },
  ];

  return (
    <div className="fade-in">
      <PageHeader
        title="Catégories"
        subtitle="Gérez les catégories de votre bibliothèque"
        addButton={{ label: 'Ajouter une catégorie', to: '/categories/new' }}
      />

      <DataTable
        columns={columns}
        data={categories}
        actions={actions}
        isLoading={loading}
      />

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        title="Supprimer la catégorie"
        message="Êtes-vous sûr de vouloir supprimer cette catégorie ? Cette action est irréversible et supprimera également tous les livres associés."
        confirmText="Supprimer"
        cancelText="Annuler"
        onConfirm={handleDeleteCategory}
        onCancel={() => setDeleteDialogOpen(false)}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default CategoriesList;