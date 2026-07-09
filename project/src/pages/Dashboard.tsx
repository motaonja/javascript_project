import React, { useEffect, useState } from 'react';
import { BookOpen, Users, RepeatIcon, CheckCircle, TrendingUp, Calendar, Clock } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatsCard from '../components/StatsCard';
import StatsChart from '../components/charts/StatsChart';
import api from '../services/api';

interface RecentActivity {
  id: number;
  type: 'emprunt' | 'retour' | 'nouveau_livre' | 'nouveau_membre';
  description: string;
  date: string;
  user?: string;
}

interface PopularBook {
  id: number;
  titre: string;
  auteur: string;
  emprunts_count: number;
  disponible: boolean;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalLivres: 0,
    totalMembres: 0,
    empruntsActifs: 0,
    livresDisponibles: 0,
  });
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);
  const [popularBooks, setPopularBooks] = useState<PopularBook[]>([]);
  const [monthlyStats, setMonthlyStats] = useState<any[]>([]);
  const [categoryStats, setCategoryStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [
        statsResponse,
        activitiesResponse,
        popularBooksResponse,
        monthlyStatsResponse,
        categoryStatsResponse
      ] = await Promise.all([
        api.get('/statistiques'),
        api.get('/activites-recentes').catch(() => ({ data: [] })),
        api.get('/livres-populaires').catch(() => ({ data: [] })),
        api.get('/statistiques-mensuelles').catch(() => ({ data: [] })),
        api.get('/statistiques-categories').catch(() => ({ data: [] }))
      ]);

      setStats(statsResponse.data);
      setRecentActivities(activitiesResponse.data);
      setPopularBooks(popularBooksResponse.data);
      setMonthlyStats(monthlyStatsResponse.data);
      setCategoryStats(categoryStatsResponse.data);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      // Set mock data if API fails
      setRecentActivities([
        {
          id: 1,
          type: 'emprunt',
          description: 'Emprunt du livre "Le Petit Prince"',
          date: new Date().toISOString(),
          user: 'Marie Dubois'
        },
        {
          id: 2,
          type: 'retour',
          description: 'Retour du livre "1984"',
          date: new Date(Date.now() - 86400000).toISOString(),
          user: 'Jean Martin'
        },
        {
          id: 3,
          type: 'nouveau_livre',
          description: 'Ajout du livre "Dune"',
          date: new Date(Date.now() - 172800000).toISOString(),
        }
      ]);

      setPopularBooks([
        { id: 1, titre: 'Le Petit Prince', auteur: 'Antoine de Saint-Exupéry', emprunts_count: 15, disponible: true },
        { id: 2, titre: '1984', auteur: 'George Orwell', emprunts_count: 12, disponible: false },
        { id: 3, titre: 'Harry Potter', auteur: 'J.K. Rowling', emprunts_count: 10, disponible: true },
        { id: 4, titre: 'Dune', auteur: 'Frank Herbert', emprunts_count: 8, disponible: true },
        { id: 5, titre: 'Neuromancer', auteur: 'William Gibson', emprunts_count: 6, disponible: true }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'emprunt':
        return '📖';
      case 'retour':
        return '✅';
      case 'nouveau_livre':
        return '📚';
      case 'nouveau_membre':
        return '👤';
      default:
        return '📋';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Aujourd\'hui';
    if (diffDays === 2) return 'Hier';
    if (diffDays <= 7) return `Il y a ${diffDays - 1} jours`;
    return date.toLocaleDateString('fr-FR');
  };

  // Chart data
  const monthlyChartData = {
    labels: monthlyStats.length > 0 
      ? monthlyStats.map(stat => stat.nom_mois?.substring(0, 3) || 'Mois')
      : ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'],
    datasets: [
      {
        label: 'Emprunts',
        data: monthlyStats.length > 0 
          ? monthlyStats.map(stat => stat.emprunts || 0)
          : [65, 59, 80, 81, 56, 55],
        backgroundColor: 'rgba(39, 55, 77, 0.8)',
        borderColor: 'rgba(39, 55, 77, 1)',
        borderWidth: 1,
      },
      {
        label: 'Retours',
        data: monthlyStats.length > 0 
          ? monthlyStats.map(stat => Math.floor((stat.emprunts || 0) * 0.8))
          : [28, 48, 40, 19, 86, 27],
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 1,
      },
    ],
  };

  const categoryChartData = {
    labels: categoryStats.length > 0 
      ? categoryStats.map(cat => cat.nom)
      : ['Fiction', 'Science', 'Histoire', 'Biographie', 'Technologie'],
    datasets: [
      {
        data: categoryStats.length > 0 
          ? categoryStats.map(cat => cat.nombre_livres || 0)
          : [30, 25, 20, 15, 10],
        backgroundColor: [
          'rgba(39, 55, 77, 0.8)',
          'rgba(82, 109, 130, 0.8)',
          'rgba(157, 178, 191, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(234, 179, 8, 0.8)',
        ],
        borderWidth: 2,
        borderColor: '#fff',
      },
    ],
  };

  const trendChartData = {
    labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
    datasets: [
      {
        label: 'Nouveaux membres',
        data: [12, 19, 15, 25],
        borderColor: 'rgba(39, 55, 77, 1)',
        backgroundColor: 'rgba(39, 55, 77, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Nouveaux livres',
        data: [8, 15, 12, 18],
        borderColor: 'rgba(34, 197, 94, 1)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="fade-in">
      <PageHeader 
        title="Tableau de bord" 
        subtitle="Bienvenue dans votre système de gestion de bibliothèque" 
      />

      {loading ? (
        <div className="flex justify-center my-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : (
        <>
          {/* Stats cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard 
              title="Livres" 
              value={stats.totalLivres} 
              icon={BookOpen} 
              color="primary" 
            />
            <StatsCard 
              title="Membres" 
              value={stats.totalMembres} 
              icon={Users} 
              color="secondary" 
            />
            <StatsCard 
              title="Emprunts actifs" 
              value={stats.empruntsActifs} 
              icon={RepeatIcon} 
              color="warning" 
            />
            <StatsCard 
              title="Livres disponibles" 
              value={stats.livresDisponibles} 
              icon={CheckCircle} 
              color="success" 
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
            <div className="card lg:col-span-2">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <TrendingUp className="h-5 w-5 text-primary mr-2" />
                  <h2 className="text-lg font-medium text-gray-900">Activité mensuelle</h2>
                </div>
                <div className="h-64">
                  <StatsChart 
                    type="bar" 
                    data={monthlyChartData}
                    options={{
                      scales: {
                        y: {
                          beginAtZero: true,
                        },
                      },
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="card">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <BookOpen className="h-5 w-5 text-primary mr-2" />
                  <h2 className="text-lg font-medium text-gray-900">Répartition par catégorie</h2>
                </div>
                <div className="h-64">
                  <StatsChart 
                    type="doughnut" 
                    data={categoryChartData}
                    options={{
                      plugins: {
                        legend: {
                          position: 'bottom' as const,
                        },
                      },
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Trends Chart */}
          <div className="grid grid-cols-1 mb-8">
            <div className="card">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <Calendar className="h-5 w-5 text-primary mr-2" />
                  <h2 className="text-lg font-medium text-gray-900">Tendances hebdomadaires</h2>
                </div>
                <div className="h-64">
                  <StatsChart 
                    type="line" 
                    data={trendChartData}
                    options={{
                      scales: {
                        y: {
                          beginAtZero: true,
                        },
                      },
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Activity and Popular Books sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <Clock className="h-5 w-5 text-primary mr-2" />
                  <h2 className="text-lg font-medium text-gray-900">Activité récente</h2>
                </div>
                <div className="space-y-4">
                  {recentActivities.length > 0 ? (
                    recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                        <span className="text-lg">{getActivityIcon(activity.type)}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                          {activity.user && (
                            <p className="text-xs text-gray-500">par {activity.user}</p>
                          )}
                          <p className="text-xs text-gray-400">{formatDate(activity.date)}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">Aucune activité récente</p>
                  )}
                </div>
              </div>
            </div>

            <div className="card">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <TrendingUp className="h-5 w-5 text-primary mr-2" />
                  <h2 className="text-lg font-medium text-gray-900">Livres populaires</h2>
                </div>
                <div className="space-y-4">
                  {popularBooks.length > 0 ? (
                    popularBooks.map((book, index) => (
                      <div key={book.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-primary">#{index + 1}</span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-gray-900 truncate">{book.titre}</p>
                            <p className="text-xs text-gray-500">{book.auteur}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-600">{book.emprunts_count} emprunts</span>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            book.disponible ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {book.disponible ? 'Disponible' : 'Emprunté'}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">Aucun livre à afficher</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;