<template>
  <div class="not-found">
    <div class="not-found-content">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <router-link to="/" class="btn btn-primary">Go to Dashboard</router-link>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  text-align: center;
}

.not-found-content {
  max-width: 500px;
  padding: var(--space-8);
}

.not-found h1 {
  font-size: 6rem;
  color: var(--primary);
  margin: 0;
  line-height: 1;
}

.not-found h2 {
  font-size: 2rem;
  margin-top: 0;
  margin-bottom: var(--space-4);
}

.not-found p {
  color: var(--neutral-600);
  margin-bottom: var(--space-6);
}

.not-found .btn {
  display: inline-block;
}
</style>