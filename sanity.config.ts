'use client';

import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { apiVersion, dataset, projectId } from './src/sanity/env';
import { schema } from './src/sanity/schemas';

export default defineConfig({
  basePath: '/admin',
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Arboré House')
          .items([
            S.listItem()
              .title('Pieces')
              .child(
                S.documentTypeList('piece')
                  .title('Pieces')
                  .defaultOrdering([{ field: 'order', direction: 'asc' }])
              ),
            S.listItem()
              .title('Site content')
              .child(
                S.document().schemaType('pageContent').documentId('siteContent')
              ),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
