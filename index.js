const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const { randomUUID } = require("node:crypto");

let productos = [            // ← 1. se llamaba "producto"; los resolvers usan "productos"
    {
        id: randomUUID(),
        nombre: "laptophp",
        precio: 1000,
        stock: 25
    },
    {
        id: randomUUID(),
        nombre: "Mouse",
        precio: 25,
        stock: 30
    }
];

const typeDefs = `
    type Producto{
        id:ID!
        nombre:String!
        precio:Float!
        stock:Int!
    }
    input ProductoInput{
        nombre:String!
        precio:Float!
        stock:Int!
    }
    type Query{
        obtenerProductos:[Producto!]!
        obtenerProducto(id:ID!):Producto
    }
    type Mutation{
        crearProducto(datos:ProductoInput!):Producto
        actualizarProducto(id:ID!, datos:ProductoInput!):Producto
        eliminarProducto(id:ID!):Boolean!
    }
`;                         

const resolvers = {
    Query: {
        obtenerProductos: () => {
            return productos;
        },
        obtenerProducto: (_, { id }) => {
            return productos.find(p => p.id === id);
        }
    },
    Mutation: {
        crearProducto: (_, { datos }) => {
            const nuevoProducto = {
                id: randomUUID(),
                ...datos
            };
            productos.push(nuevoProducto);   
            return nuevoProducto;
        },
        actualizarProducto: (_, { id, datos }) => {
            const index = productos.findIndex(p => p.id === id);
            if (index === -1) {
                return null;
            }
            productos[index] = {
                ...productos[index],        
                ...datos
            };
            return productos[index];
        },
        eliminarProducto: (_, { id }) => {
            const longitudInicial = productos.length;
            productos = productos.filter(p => p.id !== id);
            const longitudFinal = productos.length;
            return longitudFinal < longitudInicial;   
        }
    }
};

const server = new ApolloServer({
    typeDefs,
    resolvers
});

startStandaloneServer(server, {     // ← 6. sin "await" (no se permite en CommonJS)
    listen: {
        port: Number(process.env.PORT) || 4000   // ← 7. "Number" con N mayúscula
    }
}).then(({ url }) => {
    console.log(`Servidor corriendo en ${url}`);
});