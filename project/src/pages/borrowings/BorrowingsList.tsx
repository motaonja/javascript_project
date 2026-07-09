import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CheckCircle, Clock, BookOpen, User } from 'lucide-react';
import { useNotifications } from '../../contexts/NotificationContext';
import PageHeader from '../../components/PageHeader';
import DataTable from '../../components/DataTable';
import ConfirmDialog from '../../components/ConfirmDialog';
import api from '../../services/api';
import { toast } from 'react-toastify';

interface Borrowing {
  id: number;
  livre_titre: string;
  membre_nom: string;
  membre_prenom: string;
  date_emprunt: string;
  date_retour_prevue: string;
  date_retour_effective: string | null;
  statut: 'en_cours' | 'retourne' | 'en_retard';
}

const BorrowingsList: React.FC = () => {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const [borrowings, setBorrowings] = useState<Borrowing[]>([]);
  const [loading, setLoading] = useState(true);
  const [returnDialogOpen, setReturnDialogOpen] = useState(false);
  const [borrowingToReturn, setBorrowingToReturn] = useState<number | null>(null);
  const [isReturning, setIsReturning] = useState(false);

  useEffect(() => {
    fetchBorrowings();
  }, []);

  const fetchBorrowings = async () => {
    try {
      setLoading(true);
      const response = await api.get('/emprunts');
      setBorrowings(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des emprunts:', error);
      toast.error('Erreur lors du chargement des emprunts');
    } finally {
      setLoading(false);
    }
  };

  const openReturnDialog = (borrowingId: number) => {
    setBorrowingToReturn(borrowingId);
    setReturnDialogOpen(true);
  };

  const handleReturnBorrowing = async () => {
    if (!borrowingToReturn) return;

    try {
      setIsReturning(true);
      
      // Trouver les détails de l'emprunt pour la notification
      const borrowing = borrowings.find(b => b.id === borrowingToReturn);
      
      await api.put(`/emprunts/${borrowingToReturn}/retour`);
      await fetchBorrowings(); // Refresh the list
      
      if (borrowing) {
        // Ajouter une notification de retour
        addNotification({
          type: 'retour',
          message: `Retour du livre "${borrowing.livre_titre}" par ${borrowing.membre_prenom} ${borrowing.membre_nom}`,
          data: {
            user: `${borrowing.membre_prenom} ${borrowing.membre_nom}`,
            book: borrowing.livre_titre
          }
        });
      }
      
      toast.success('Retour enregistré avec succès');
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement du retour:', error);
      toast.error('Erreur lors de l\'enregistrement du retour');
    } finally {
      setIsReturning(false);
      setReturnDialogOpen(false);
      setBorrowingToReturn(null);
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'en_cours':
        return 'badge-primary';
      case 'retourne':
        return 'badge-success';
      case 'en_retard':
        return 'badge-error';
      default:
        return 'badge-secondary';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const columns = [
    {
      id: 'livre',
      header: 'Livre',
      accessor: (borrowing: Borrowing) => (
        <div className="flex items-center">
          <BookOpen className="h-5 w-5 text-gray-400 mr-2" />
          <span className="font-medium text-gray-900">{borrowing.livre_titre}</span>
        </div>
      ),
    },
    {
      id: 'membre',
      header: 'Membre',
      accessor: (borrowing: Borrowing) => (
        <div className="flex items-center">
          <User className="h-5 w-5 text-gray-400 mr-2" />
          <span>{borrowing.membre_prenom} {borrowing.membre_nom}</span>
        </div>
      ),
    },
    {
      id: 'dates',
      header: 'Dates',
      accessor: (borrowing: Borrowing) => (
        <div className="space-y-1">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 text-gray-400 mr-2" />
            <span>Emprunté le {formatDate(borrowing.date_emprunt)}</span>
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 text-gray-400 mr-2" />
            <span>Retour prévu le {formatDate(borrowing.date_retour_prevue)}</span>
          </div>
          {borrowing.date_retour_effective && (
            <div className="flex items-center">
              <CheckCircle className="h-4 w-4 text-success mr-2" />
              <span>Retourné le {formatDate(borrowing.date_retour_effective)}</span>
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'statut',
      header: 'Statut',
      accessor: (borrowing: Borrowing) => (
        <span className={`badge ${getStatusBadgeClass(borrowing.statut)}`}>
          {borrowing.statut === 'en_cours' ? 'En cours' :
           borrowing.statut === 'retourne' ? 'Retourné' : 'En retard'}
        </span>
      ),
    },
  ];

  const actions = [
    {
      label: 'Marquer comme retourné',
      icon: <CheckCircle className="h-4 w-4" />,
      onClick: (borrowing: Borrowing) => openReturnDialog(borrowing.id),
      color: 'text-success hover:text-success/80',
      show: (borrowing: Borrowing) => borrowing.statut === 'en_cours' || borrowing.statut === 'en_retard',
    },
  ].filter(action => !action.show || borrowings.some(b => action.show!(b)));

  return (
    <div className="fade-in">
      <PageHeader
        title="Emprunts"
        subtitle="Gérez les emprunts de votre bibliothèque"
        addButton={{ label: 'Nouvel emprunt', to: '/borrowings/new' }}
      />

      <DataTable
        columns={columns}
        data={borrowings}
        actions={actions.map(action => ({
          ...action,
          onClick: action.onClick,
          show: undefined // Remove show property for DataTable
        }))}
        isLoading={loading}
      />

      <ConfirmDialog
        isOpen={returnDialogOpen}
        title="Confirmer le retour"
        message="Voulez-vous confirmer le retour de cet emprunt ?"
        confirmText="Confirmer"
        cancelText="Annuler"
        onConfirm={handleReturnBorrowing}
        onCancel={() => setReturnDialogOpen(false)}
        isLoading={isReturning}
      />
    </div>
  );
};

export default BorrowingsList;