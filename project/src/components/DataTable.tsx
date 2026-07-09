import React from 'react';
import { ChevronLeft, ChevronRight, Edit, Trash, Eye } from 'lucide-react';

interface Column {
  id: string;
  header: string;
  accessor: (item: any) => React.ReactNode;
}

interface Action {
  label: string;
  icon: React.ReactNode;
  onClick: (item: any) => void;
  color?: string;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  actions?: Action[];
  isLoading?: boolean;
  pagination?: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  };
}

const DataTable: React.FC<DataTableProps> = ({
  columns,
  data,
  actions,
  isLoading = false,
  pagination,
}) => {
  // Default actions
  const defaultActions: Action[] = [
    {
      label: 'Voir',
      icon: <Eye className="h-4 w-4" />,
      onClick: () => {},
      color: 'text-blue-600 hover:text-blue-800',
    },
    {
      label: 'Modifier',
      icon: <Edit className="h-4 w-4" />,
      onClick: () => {},
      color: 'text-yellow-600 hover:text-yellow-800',
    },
    {
      label: 'Supprimer',
      icon: <Trash className="h-4 w-4" />,
      onClick: () => {},
      color: 'text-red-600 hover:text-red-800',
    },
  ];

  // Use provided actions or default ones
  const tableActions = actions || defaultActions;

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.id} scope="col">
                {column.header}
              </th>
            ))}
            {tableActions.length > 0 && <th scope="col">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={columns.length + (tableActions.length > 0 ? 1 : 0)} className="text-center py-8">
                <div className="flex justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (tableActions.length > 0 ? 1 : 0)} className="text-center py-8">
                Aucune donnée disponible
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                {columns.map((column) => (
                  <td key={`${index}-${column.id}`}>{column.accessor(item)}</td>
                ))}
                {tableActions.length > 0 && (
                  <td className="whitespace-nowrap text-sm font-medium space-x-2">
                    {tableActions.map((action, actionIndex) => (
                      <button
                        key={actionIndex}
                        onClick={() => action.onClick(item)}
                        className={`p-1 rounded-md ${action.color || 'text-gray-600 hover:text-gray-900'}`}
                        title={action.label}
                      >
                        {action.icon}
                      </button>
                    ))}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>

      {pagination && (
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Page <span className="font-medium">{pagination.currentPage}</span> sur{' '}
                <span className="font-medium">{pagination.totalPages}</span>
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button
                  onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
                  disabled={pagination.currentPage === 1}
                  className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium ${
                    pagination.currentPage === 1
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <span className="sr-only">Précédent</span>
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
                  disabled={pagination.currentPage === pagination.totalPages}
                  className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium ${
                    pagination.currentPage === pagination.totalPages
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <span className="sr-only">Suivant</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;