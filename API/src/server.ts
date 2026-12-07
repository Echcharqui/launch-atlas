import { readFileSync } from 'node:fs';
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

const typeDefs = readFileSync(
  new URL("./schema.graphql", import.meta.url),
  "utf-8",
);

// Our temporary data source: demo records stored in memory.
const launchpads = [
    { id: "1", name: "Atlas Pad", location: "Florida" },
    { id: "2", name: "Horizon Pad", location: "California" },
];

// Resolvers: provide the data for schema fields.
const resolvers = {
    Query: {
        launchpads: () => {
            console.log("Query.launchpads resolver called");
            return launchpads
        },
        launchpad: (_parent: unknown, args: { id: string }) => {
            console.log("Received arguments:", args);
            return launchpads.find((pad) => pad.id === args.id) ?? null;
        }
    },
};

const server = new ApolloServer({
    typeDefs,
    resolvers,
});

const { url } = await startStandaloneServer(server, {
    listen: { port: 4000, host: "127.0.0.1" },
});

console.log(`Launch Atlas API ready at ${url}`);