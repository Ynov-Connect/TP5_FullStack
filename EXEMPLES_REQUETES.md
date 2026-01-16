# Exemples de Requêtes GraphQL

Le projet fonctionne en ouvrant le fichier html pour tester les requetes


---

## Requêtes Disponibles

### Récupérer tous les utilisateurs

```graphql
query {
  users {
    id
    username
    email
  }
}
```

---

### Récupérer un utilisateur avec ses posts

```graphql
query {
  user(id: "1") {
    username
    posts {
      id
      content
      imageUrl
    }
  }
}
```

---

### Récupérer les abonnés et abonnements d'un utilisateur

```graphql
query {
  user(id: "1") {
    username
    following {
      username
    }
    followers {
      username
    }
  }
}
```

---

### Récupérer un post avec ses likes et commentaires

```graphql
query {
  post(id: "101") {
    content
    imageUrl
    author {
      username
    }
    likes {
      username
    }
    comments {
      content
      author {
        username
      }
    }
  }
}
```

---

### Récupérer tous les posts avec leurs relations complètes

```graphql
query {
  posts {
    id
    content
    imageUrl
    author {
      username
      email
    }
    likes {
      username
    }
    comments {
      content
      author {
        username
      }
    }
  }
}
```

---

### Requête complexe : utilisateur avec TOUT

```graphql
query {
  user(id: "1") {
    username
    email
    
    # Ses posts
    posts {
      content
      likes {
        username
      }
      comments {
        content
      }
    }
    
    # Ses abonnements
    following {
      username
    }
    
    # Ses abonnés
    followers {
      username
    }
  }
}
```

---

## Structure des données

### Users
- Alice (id: 1) suit Bob et Charlie
- Bob (id: 2) suit Alice
- Charlie (id: 3) ne suit personne

### Posts 
- Alice a 2 posts (101, 102)
- Bob a 1 post (103)

### Comments 
- Post 101 a 2 commentaires (de Bob et Charlie)
- Post 103 a 1 commentaire (d'Alice)

### Likes
- Post 101 : aimé par Bob et Charlie
- Post 102 : aimé par Bob
- Post 103 : aimé par Alice
