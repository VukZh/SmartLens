import { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "../backend/src/schema.gql",
  documents: ["src/**/*.ts", "src/**/*.tsx"],
  generates: {
    "src/generated/graphql.ts": {
      plugins: [
        'add',
        'typescript',
        'typescript-operations',
        'typescript-react-apollo',
      ],
      config: {
        content: '/* eslint-disable */\n// @ts-nocheck',
        withHooks: true,
        reactApolloVersion: 3,
        noNamespaces: true,
        gqlImport: '@apollo/client/core#gql',
        apolloReactHooksImportFrom: '@apollo/client/react',
        apolloReactCommonImportFrom: '@apollo/client/react',
      }
    },
  }
};

export default config;
