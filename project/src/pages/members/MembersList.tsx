import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash, Mail, Phone } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import ConfirmDialog from '../../components/ConfirmDialog';
import api from '../../services/api';
import { toast } from 'react-toastify';

interface Member {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  adresse: string;
}

const MembersList: React.FC = () => {
  const navigate = useNavigate();
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/membres');
      setMembers(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des membres:', error);
      toast.error('Erreur lors du chargement des membres');
    } finally {
      setLoading(false);
    }
  };

  const handleEditMember = (memberId: number) => {
    navigate(`/members/edit/${memberId}`);
  };

  const openDeleteDialog = (memberId: number) => {
    setMemberToDelete(memberId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteMember = async () => {
    if (!memberToDelete) return;

    try {
      setIsDeleting(true);
      await api.delete(`/membres/${memberToDelete}`);
      setMembers(members.filter(member => member.id !== memberToDelete));
      toast.success('Membre supprimé avec succès');
    } catch (error) {
      console.error('Erreur lors de la suppression du membre:', error);
      toast.error('Erreur lors de la suppression du membre');
    } finally {
      setIsDeleting(false);
      setDeleteDialogOpen(false);
      setMemberToDelete(null);
    }
  };

  const columns = [
    {
      id: 'nom',
      header: 'Nom',
      accessor: (member: Member) => (
        <span className="font-medium text-gray-900">
          {member.prenom} {member.nom}
        </span>
      ),
    },
    {
      id: 'contact',
      header: 'Contact',
      accessor: (member: Member) => (
        <div className="space-y-1">
          <div className="flex items-center">
            <Mail className="h-4 w-4 text-gray-400 mr-2" />
            <span>{member.email}</span>
          </div>
          {member.telephone && (
            <div className="flex items-center">
              <Phone className="h-4 w-4 text-gray-400 mr-2" />
              <span>{member.telephone}</span>
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'adresse',
      header: 'Adresse',
      accessor: (member: Member) => member.adresse || '-',
    },
  ];

  const actions = [
    {
      label: 'Modifier',
      icon: <Edit className="h-4 w-4" />,
      onClick: (member: Member) => handleEditMember(member.id),
      color: 'text-yellow-600 hover:text-yellow-800',
    },
    {
      label: 'Supprimer',
      icon: <Trash className="h-4 w-4" />,
      onClick: (member: Member) => openDeleteDialog(member.id),
      color: 'text-red-600 hover:text-red-800',
    },
  ];

  return (
    <div className="fade-in">
      <PageHeader
        title="Membres"
        subtitle="Gérez les membres de votre bibliothèque"
        addButton={{ label: 'Ajouter un membre', to: '/members/new' }}
      />

      <DataTable
        columns={columns}
        data={members}
        actions={actions}
        isLoading={loading}
      />

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        title="Supprimer le membre"
        message="Êtes-vous sûr de vouloir supprimer ce membre ? Cette action est irréversible."
        confirmText="Supprimer"
        cancelText="Annuler"
        onConfirm={handleDeleteMember}
        onCancel={() => setDeleteDialogOpen(false)}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default MembersList;