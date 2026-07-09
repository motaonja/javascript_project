import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import ConfirmDialog from '../../components/ConfirmDialog';
import api from '../../services/api';
import { toast } from 'react-toastify';

interface Author {
  id: number;
  nom: string;
  prenom: string;
  date_naissance: string;
  nationalite: string;
}

const AuthorsList: React.FC = () => {
  const navigate = useNavigate();
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [authorToDelete, setAuthorToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchAuthors();
  }, []);

  const fetchAuthors = async () => {
    try {
      setLoading(true);
      const response = await api.get('/auteurs');
      setAuthors(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des auteurs:', error);
      toast.error('Erreur lors du chargement des auteurs');
    } finally {
      setLoading(false);
    }
  };

  const handleEditAuthor = (authorId: number) => {
    navigate(`/authors/edit/${authorId}`);
  };

  const openDeleteDialog = (authorId: number) => {
    setAuthorToDelete(authorId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteAuthor = async () => {
    if (!authorToDelete) return;

    try {
      setIsDeleting(true);
      await api.delete(`/auteurs/${authorToDelete}`);
      setAuthors(authors.filter(author => author.id !== authorToDelete));
      toast.success('Auteur supprimé avec succès');
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'auteur:', error);
      toast.error('Erreur lors de la suppression de l\'auteur');
    } finally {
      setIsDeleting(false);
      setDeleteDialogOpen(false);
      setAuthorToDelete(null);
    }
  };

  const columns = [
    {
      id: 'nom',
      header: 'Nom',
      accessor: (author: Author) => (
        <span className="font-medium text-gray-900">
          {author.prenom} {author.nom}
        </span>
      ),
    },
    {
      id: 'nationalite',
      header: 'Nationalité',
      accessor: (author: Author) => author.nationalite || '-',
    },
    {
      id: 'date_naissance',
      header: 'Date de naissance',
      accessor: (author: Author) => author.date_naissance ? new Date(author.date_naissance).toLocaleDateString('fr-FR') : '-',
    },
  ];

  const actions = [
    {
      label: 'Modifier',
      icon: <Edit className="h-4 w-4" />,
      onClick: (author: Author) => handleEditAuthor(author.id),
      color: 'text-yellow-600 hover:text-yellow-800',
    },
    {
      label: 'Supprimer',
      icon: <Trash className="h-4 w-4" />,
      onClick: (author: Author) => openDeleteDialog(author.id),
      color: 'text-red-600 hover:text-red-800',
    },
  ];

  return (
    <div className="fade-in">
      <PageHeader
        title="Auteurs"
        subtitle="Gérez les auteurs de votre bibliothèque"
        addButton={{ label: 'Ajouter un auteur', to: '/authors/new' }}
      />

      <DataTable
        columns={columns}
        data={authors}
        actions={actions}
        isLoading={loading}
      />

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        title="Supprimer l'auteur"
        message="Êtes-vous sûr de vouloir supprimer cet auteur ? Cette action est irréversible et supprimera également tous les livres associés."
        confirmText="Supprimer"
        cancelText="Annuler"
        onConfirm={handleDeleteAuthor}
        onCancel={() => setDeleteDialogOpen(false)}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default AuthorsList;