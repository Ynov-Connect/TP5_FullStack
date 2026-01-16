# TP5 FullStack - GraphQL API

Implémentation d'un serveur GraphQL avec Apollo Server simulant un réseau social.


## Installation

```bash
npm install
```

## ▶️ Lancement

```bash
npm start
```

Le serveur démarre sur **http://localhost:4000/**

## 🧪 Tester l'API

Ouvrez le fichier `client.html` pour accéder à l'interface de test GraphQL.

### Exemples de requêtes

Voir le fichier [EXEMPLES_REQUETES.md](EXEMPLES_REQUETES.md)

**Exemple simple :**
```graphql
query {
  users {
    id
    username
    email
    posts {
      content
    }
  }
}
```

## Schéma

### Types
- `User`
- `Post` 
- `Comment` 

### Queries
- `users` 
- `user(id: ID!)` 
- `posts` 
- `post(id: ID!)` 

## Technologies

- Node.js
- Apollo Server 
- GraphQL

## Structure du projet

```
TP5_FullStack/
├── index.js              # Serveur GraphQL principal
├── client.html           # Interface web de test
├── EXEMPLES_REQUETES.md  # Documentation des requêtes
├── package.json
└── README.md
