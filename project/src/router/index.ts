import Dashboard from '../views/Dashboard.vue';
import BooksList from '../views/books/BooksList.vue';
import BookDetails from '../views/books/BookDetails.vue';
import BookForm from '../views/books/BookForm.vue';
import CategoriesList from '../views/categories/CategoriesList.vue';
import CategoryForm from '../views/categories/CategoryForm.vue';
import MembersList from '../views/members/MembersList.vue';
import MemberDetails from '../views/members/MemberDetails.vue';
import MemberForm from '../views/members/MemberForm.vue';
import BorrowingsList from '../views/borrowings/BorrowingsList.vue';
import BorrowingForm from '../views/borrowings/BorrowingForm.vue';
import NotFound from '../views/NotFound.vue';

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard
  },
  // Books routes
  {
    path: '/books',
    name: 'BooksList',
    component: BooksList
  },
  {
    path: '/books/new',
    name: 'AddBook',
    component: BookForm
  },
  {
    path: '/books/:id',
    name: 'BookDetails',
    component: BookDetails,
    props: true
  },
  {
    path: '/books/:id/edit',
    name: 'EditBook',
    component: BookForm,
    props: true
  },
  // Categories routes
  {
    path: '/categories',
    name: 'CategoriesList',
    component: CategoriesList
  },
  {
    path: '/categories/new',
    name: 'AddCategory',
    component: CategoryForm
  },
  {
    path: '/categories/:id/edit',
    name: 'EditCategory',
    component: CategoryForm,
    props: true
  },
  // Members routes
  {
    path: '/members',
    name: 'MembersList',
    component: MembersList
  },
  {
    path: '/members/new',
    name: 'AddMember',
    component: MemberForm
  },
  {
    path: '/members/:id',
    name: 'MemberDetails',
    component: MemberDetails,
    props: true
  },
  {
    path: '/members/:id/edit',
    name: 'EditMember',
    component: MemberForm,
    props: true
  },
  // Borrowings routes
  {
    path: '/borrowings',
    name: 'BorrowingsList',
    component: BorrowingsList
  },
  {
    path: '/borrowings/new',
    name: 'NewBorrowing',
    component: BorrowingForm
  },
  // 404 route
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound
  }
];

export default routes;