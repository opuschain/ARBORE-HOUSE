import type { PortableTextBlock } from '@portabletext/react';

import type { PieceImage } from './image';

export type PieceCategory = 'sculpture' | 'slab';
export type PieceStatus = 'available' | 'sold' | 'commission';
export type PaymentModel = 'full' | 'deposit';

export type Piece = {
  _id: string;
  title: string;
  slug: string;
  category: PieceCategory;
  status: PieceStatus;
  price?: number;
  paymentModel: PaymentModel;
  depositPercentage?: number;
  description?: PortableTextBlock[];
  dimensions?: string;
  materials?: string;
  baseDetails?: string;
  timberSpecies?: string;
  images: PieceImage[];
  order: number;
  featured?: boolean;
  stripePriceId?: string;
};

export type PageContent = {
  homeBrandStatement: string;
  studioBody?: PortableTextBlock[];
  studioImages?: PieceImage[];
  commissionBody?: PortableTextBlock[];
};
