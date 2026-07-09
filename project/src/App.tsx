import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Context providers
import { NotificationProvider } from './contexts/NotificationContext';

// Layout components
import MainLayout from './layouts/MainLayout';

// Pages
import Dashboard from './pages/Dashboard';
import BooksList from './pages/books/BooksList';
import BookDetails from './pages/books/BookDetails';
import BookForm from './pages/books/BookForm';
import AuthorsList from './pages/authors/AuthorsList';
import AuthorForm from './pages/authors/AuthorForm';
import CategoriesList from './pages/categories/CategoriesList';
import CategoryForm from './pages/categories/CategoryForm';
import MembersList from './pages/members/MembersList';
import MemberForm from './pages/members/MemberForm';
import BorrowingsList from './pages/borrowings/BorrowingsList';
import BorrowingForm from './pages/borrowings/BorrowingForm';

function App() {
  return (
    <NotificationProvider>
      <Router>
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            
            {/* Books routes */}
            <Route path="books" element={<BooksList />} />
            <Route path="books/new" element={<BookForm />} />
            <Route path="books/edit/:id" element={<BookForm />} />
            <Route path="books/:id" element={<BookDetails />} />
            
            {/* Authors routes */}
            <Route path="authors" element={<AuthorsList />} />
            <Route path="authors/new" element={<AuthorForm />} />
            <Route path="authors/edit/:id" element={<AuthorForm />} />
            
            {/* Categories routes */}
            <Route path="categories" element={<CategoriesList />} />
            <Route path="categories/new" element={<CategoryForm />} />
            <Route path="categories/edit/:id" element={<CategoryForm />} />
            
            {/* Members routes */}
            <Route path="members" element={<MembersList />} />
            <Route path="members/new" element={<MemberForm />} />
            <Route path="members/edit/:id" element={<MemberForm />} />
            
            {/* Borrowings routes */}
            <Route path="borrowings" element={<BorrowingsList />} />
            <Route path="borrowings/new" element={<BorrowingForm />} />
          </Route>
        </Routes>
      </Router>
    </NotificationProvider>
  );
}

export default App;