export default ({ env }) => ({
  'users-permissions': {
    config: {
      jwt: {
        expiresIn: '30y',
      },
    },
  },

  email: {
    config: {
      provider: 'amazon-ses',
      providerOptions: {
        region: 'us-east-1',
        credentials: {
          accessKeyId: env('AWS_ACCESS_KEY_ID'),
          secretAccessKey: env('AWS_ACCESS_SECRET'),
        },
      },
      settings: {
        defaultFrom: '"Skaut Trebic" <neodpovidat@rikitantrebic.cz>',
        defaultReplyTo: 'neodpovidat@rikitantrebic.cz',
      },
    },
  },

  upload: {
    config: {
      provider: 'aws-s3',
      providerOptions: {
        s3Options: {
          credentials: {
            accessKeyId: env('AWS_ACCESS_KEY_ID'),
            secretAccessKey: env('AWS_ACCESS_SECRET'),
          },
          region: 'eu-central-1',
          params: {
            Bucket: env('AWS_S3_BUCKET_NAME'),
          },
        },
      },
      actionOptions: {
        upload: {},
        uploadStream: {},
        delete: {},
      },
    },
  },

  'strapi-v5-plugin-populate-deep': {
    config: {
      defaultDepth: 5,
      // never expose admin users (createdBy/updatedBy) through ?pLevel
      skipCreatorFields: true,
    },
  },

  'create-admin-customization': {
    enabled: true,
    resolve: './src/plugins/create-admin-customization',
  },

  comments: {
    enabled: true,
    config: {
      enabledCollections: ['api::post.post', 'api::totem.totem'],
      entryLabel: {
        '*': ['Title', 'title', 'Name', 'name', 'Subject', 'subject'],
        'api::post.post': ['title'],
      },
      gql: {
        auth: true,
      },
    },
  },

  'config-sync': {
    enabled: true,
    config: {
      syncDir: 'config/sync/',
      minify: false,
      importOnBootstrap: false,
      customTypes: [],
      excludedTypes: [],
      excludedConfig: [],
    },
  },

  // Keep graphql after comments: the comments plugin registers its GraphQL schema
  // during bootstrap, before the graphql plugin builds the schema.
  graphql: {
    config: {
      // Keep the Strapi v4 response shape (data { id attributes { ... } }) that the client expects.
      v4CompatibilityMode: true,
      defaultLimit: 25,
      // the client asks for whole lists with `limit: -1` (contact cards, gallery photos)
      maxLimit: 1000,
      depthLimit: 10,
    },
  },
});
