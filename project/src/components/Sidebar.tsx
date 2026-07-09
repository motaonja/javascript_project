import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BookOpen, 
  Users, 
  Tag, 
  User, 
  RepeatIcon, 
  BarChart2, 
  X
} from 'lucide-react';

interface SidebarProps {
  closeSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ closeSidebar }) => {
  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200">
      {/* Logo and close button (mobile only) */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
        <div className="flex items-center">
          <BookOpen className="h-8 w-8 text-primary" />
          <h1 className="ml-2 text-xl font-bold text-primary">WeeBook</h1>
        </div>
        <button 
          className="lg:hidden rounded-md text-gray-500 hover:text-gray-700 focus:outline-none"
          onClick={closeSidebar}
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        <NavLink 
          to="/" 
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          end
        >
          <BarChart2 className="w-5 h-5" />
          <span>Tableau de bord</span>
        </NavLink>

        <NavLink 
          to="/books" 
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <BookOpen className="w-5 h-5" />
          <span>Livres</span>
        </NavLink>

        <NavLink 
          to="/authors" 
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <User className="w-5 h-5" />
          <span>Auteurs</span>
        </NavLink>

        <NavLink 
          to="/categories" 
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <Tag className="w-5 h-5" />
          <span>Catégories</span>
        </NavLink>

        <NavLink 
          to="/members" 
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <Users className="w-5 h-5" />
          <span>Membres</span>
        </NavLink>

        <NavLink 
          to="/borrowings" 
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <RepeatIcon className="w-5 h-5" />
          <span>Emprunts</span>
        </NavLink>
      </nav>

    
      
    </div>
  );
};

export default Sidebar;