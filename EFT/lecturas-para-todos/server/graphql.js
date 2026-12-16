const { buildSchema } = require('graphql');
const { listarGeneros, listarLibros } = require('./services');

const schema = buildSchema(`
  type Usuario {
    id: ID!
    nombre: String!
    correo: String!
  }

  type PrestamoActivo {
    usuario: Usuario!
    fechaPrestamo: String!
    fechaDevolucion: String!
  }

  type Libro {
    id: ID!
    titulo: String!
    autor: String!
    isbn: String!
    genero: String!
    copiasTotales: Int!
    copiasPrestadas: Int!
    copiasDisponibles: Int!
    prestamosActivos: [PrestamoActivo!]!
  }

  type Genero {
    nombre: String!
    totalLibros: Int!
  }

  type Query {
    generos: [Genero!]!
    "Máximo 10 libros por género. Sin género devuelve todos los géneros."
    libros(genero: String, limite: Int = 10): [Libro!]!
  }
`);

const rootValue = {
  generos: () => listarGeneros(),
  libros: ({ genero, limite }) => listarLibros({ genero, limite }),
};

module.exports = { schema, rootValue };
