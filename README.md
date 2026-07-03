# Ford Dashboard (Angular + TypeScript)

> Projeto ajustado para **Angular 19** e **Node 22** (builder novo `@angular/build:application`,
> `package.json` e `tsconfig.json` nas versões compatíveis).

Projeto do Desafio Sprint 07 — dashboard Angular para a Ford, com **login**, **home** e
**dashboard**, integrado ao back-end real fornecido em `Api-Sprint7-main.zip`.

## ⚠️ Importante: porta da API

O PDF do desafio menciona `http://localhost:3000` e os endpoints `GET /vehicle` e
`GET /vehicleData`. **Esses dados não batem com o `api.js` fornecido.** O back-end
real:

- roda em `http://localhost:3001` (`app.listen(3001, ...)`)
- expõe `POST /login` (body `{ nome, senha }`)
- expõe `GET /vehicles` (não `/vehicle`)
- expõe `POST /vehicleData` (não `GET`), com body `{ vin }`

Este projeto Angular foi implementado seguindo o **`api.js` real**, ignorando a porta
e os métodos citados no PDF, conforme solicitado. Isso está centralizado em
`src/environments/environment.ts` (`apiUrl: 'http://localhost:3001'`) e nos serviços
`AuthService` / `VehicleService`.

## Estrutura

```
src/app/
├── models/                 # User, Vehicle, VehicleData (tipados conforme api.js)
├── services/
│   ├── auth.service.ts     # POST /login
│   └── vehicle.service.ts  # GET /vehicles, POST /vehicleData
├── guards/
│   └── auth.guard.ts       # protege /home e /dashboard
└── pages/
    ├── login/              # Ação 1
    ├── home/                # Ação 2
    └── dashboard/           # Ação 3
```

## Como rodar

### 1. Back-end (api.js)
```bash
cd backend
npm install
node api.js
# API disponível em http://localhost:3001
```

### 2. Front-end (Angular)
```bash
npm install
npm start
# App disponível em http://localhost:4200
```

Login de teste: usuário `admin`, senha `123456`.
VIN de exemplo já pré-carregado no dashboard: `2FRHDUYS2Y63NHD22454`.

## Requisitos atendidos

- **TypeScript**: interfaces tipadas (`User`, `Vehicle`, `VehicleData`) usadas em
  toda a aplicação.
- **Angular**: `modules` (`AppModule`, `AppRoutingModule`), `components` (login,
  home, dashboard) e `services` (`AuthService`, `VehicleService`).
- **Comunicação com back-end real** (porta 3001, métodos corretos).
- **Bootstrap** via `node_modules/bootstrap` (classes utilitárias em todos os
  templates).
- **Diretivas Angular**: `ngModel` (login), `ngIf` (estados de loading/erro/dados),
  `ngFor` (lista de veículos e tabela).
- **RxJS**: `map`, `pluck`, `debounceTime`, `filter`, `distinctUntilChanged` usados
  em `vehicle.service.ts` e `dashboard.component.ts` para as buscas reativas de
  modelo e VIN.
