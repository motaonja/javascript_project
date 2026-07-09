import React, { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  addButton?: {
    label: string;
    to: string;
  };
  children?: ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, addButton, children }) => {
  return (
    <div className="page-header">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
      </div>
      <div className="flex items-center space-x-4 mt-4 md:mt-0">
        {children}
        {addButton && (
          <Link to={addButton.to} className="btn-primary flex items-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>{addButton.label}</span>
          </Link>
        )}
      </div>
    </div>
  );
};

export default PageHeader;