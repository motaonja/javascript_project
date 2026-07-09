import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import { createPinia } from 'pinia';
import './style.css';
import App from './App.vue';
import routes from './router';

// Create Pinia store
const pinia = createPinia();

// Create router
const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Create and mount app
const app = createApp(App);
app.use(pinia);
app.use(router);
app.mount('#app');