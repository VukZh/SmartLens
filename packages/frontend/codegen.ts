import { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "../backend/src/schema.gql",
  documents: ["src/gqlApi/**/*.ts"],
  generates: {
    "src/generated/types.ts": {
      plugins: [
        { add: { content: '/* eslint-disable */\n// @ts-nocheck' } },
        'typescript',
      ],
      config: {
        declarationKind: 'interface',
        enumsAsTypes: true,
        useTypeImports: true,
      },
    },
    "src/generated/graphql.ts": {
      preset: 'import-types',
      presetConfig: { typesPath: './types' },
      plugins: [
        { add: { content: '/* eslint-disable */\n// @ts-nocheck' } },
        'typescript-operations',
        'typescript-react-apollo',
      ],
      config: {
        skipTypename: true,
        withHooks: true,
        noNamespaces: true,
        useTypeImports: true,
        gqlImport: '@apollo/client/core#gql',
        apolloReactHooksImportFrom: '@apollo/client/react',
        apolloReactCommonImportFrom: '@apollo/client/react',
      },
    },
  },
};

export default config;
