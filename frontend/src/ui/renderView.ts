import type { Greeting } from "../domain/Greeting";

export const renderLoading = (root: HTMLElement): void => {
  root.innerHTML = `
    <main class="card">
      <h1>Test Page</h1>
      <p>Loading data from backend...</p>
    </main>
  `;
};

export const renderGreeting = (root: HTMLElement, greeting: Greeting): void => {
  root.innerHTML = `
    <main class="card">
      <h1>Test Page</h1>
      <p>${greeting.message}</p>
      <small>source: ${greeting.source} | ${greeting.createdAt}</small>
    </main>
  `;
};

export const renderError = (root: HTMLElement, error: Error): void => {
  root.innerHTML = `
    <main class="card">
      <h1>Test Page</h1>
      <p class="error">${error.message}</p>
      <small>Confirm backend is running on port 3000.</small>
    </main>
  `;
};