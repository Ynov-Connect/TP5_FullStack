const { ApolloServer, gql } = require('apollo-server');

const users = [
  { id: '1', username: 'alice', email: 'alice@example.com', followingIds: ['2', '3'] },
  { id: '2', username: 'bob', email: 'bob@example.com', followingIds: ['1'] },
  { id: '3', username: 'charlie', email: 'charlie@example.com', followingIds: [] },
];

const posts = [
  { 
    id: '101', 
    userId: '1', 
    content: 'Mon premier post !', 
    imageUrl: 'http://example.com/img1.jpg',
    likedByUserIds: ['2', '3'] 
  },
  { 
    id: '102', 
    userId: '1', 
    content: 'Une belle journée.', 
    imageUrl: null,
    likedByUserIds: ['2'] 
  },
  { 
    id: '103', 
    userId: '2', 
    content: 'J\'adore GraphQL', 
    imageUrl: 'http://example.com/graphql.png',
    likedByUserIds: ['1'] 
  },
];

const comments = [
  { id: '201', userId: '2', postId: '101', content: 'Super !' },
  { id: '202', userId: '3', postId: '101', content: 'Bienvenue Alice.' },
  { id: '203', userId: '1', postId: '103', content: 'Moi aussi !' },
];

const typeDefs = gql`
  type User {
    id: ID!
    username: String!
    email: String
    
    posts: [Post]          
    following: [User]       
    followers: [User]       
  }

  type Post {
    id: ID!
    content: String
    imageUrl: String
    
    author: User!          
    likes: [User]           
    comments: [Comment]     
  }

  type Comment {
    id: ID!
    content: String!
    
    author: User!          
  }

  type Query {
    users: [User]
    user(id: ID!): User
    posts: [Post]
    post(id: ID!): Post
  }
`;

const resolvers = {
  Query: {
    users: () => users,
    user: (_, args) => users.find(u => u.id === args.id),
    posts: () => posts,
    post: (_, args) => posts.find(p => p.id === args.id),
  },

  User: {
    posts: (parent) => {
      return posts.filter(post => post.userId === parent.id);
    },
    following: (parent) => {
      return users.filter(user => parent.followingIds.includes(user.id));
    },
    followers: (parent) => {
      return users.filter(user => user.followingIds.includes(parent.id));
    }
  },

  Post: {
    author: (parent) => {
      return users.find(user => user.id === parent.userId);
    },
    likes: (parent) => {
      return users.filter(user => parent.likedByUserIds.includes(user.id));
    },
    comments: (parent) => {
      return comments.filter(comment => comment.postId === parent.id);
    }
  },

  Comment: {
    author: (parent) => {
      return users.find(user => user.id === parent.userId);
    }
  }
};

const server = new ApolloServer({ 
  typeDefs, 
  resolvers,
  introspection: true,  
  cors: {
    origin: '*',  
    credentials: true
  }
});
