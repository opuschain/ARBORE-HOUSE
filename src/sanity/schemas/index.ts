import type { SchemaTypeDefinition } from 'sanity';

import { pageContentType } from './pageContent';
import { pieceType } from './piece';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [pieceType, pageContentType],
};
