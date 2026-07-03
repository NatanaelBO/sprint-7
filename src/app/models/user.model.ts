// Shape returned by POST /login in api.js: { id, nome, email }
export interface User {
  id: number;
  nome: string;
  email: string;
}

// Body expected by POST /login: { nome, senha }
export interface LoginRequest {
  nome: string;
  senha: string;
}
