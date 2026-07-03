// IMPORTANT: the challenge PDF references http://localhost:3000, but the
// backend actually provided in api.js listens on port 3001. This app is
// wired to the REAL backend (api.js), not the PDF's port.
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3001'
};
