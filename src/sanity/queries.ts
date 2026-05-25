import { groq } from 'next-sanity';

const pieceProjection = groq`
  _id,
  title,
  "slug": slug.current,
  category,
  status,
  price,
  paymentModel,
  depositPercentage,
  description,
  dimensions,
  materials,
  baseDetails,
  timberSpecies,
  order,
  featured,
  stripePriceId,
  "images": images[]{
    _type,
    "asset": asset,
    alt,
    "lqip": asset->metadata.lqip
  }
`;

// Sort order across the site: sculptures before slabs, available before sold
// before commission, then by the maker's manual display order.
const categoryRank = groq`select(category == "sculpture" => 0, 1)`;
const statusRank = groq`select(status == "available" => 0, status == "sold" => 1, 2)`;

export const allPiecesQuery = groq`
  *[_type == "piece"] | order(${categoryRank} asc, ${statusRank} asc, order asc) {
    ${pieceProjection}
  }
`;

export const featuredPiecesQuery = groq`
  *[_type == "piece" && featured == true]
    | order(${categoryRank} asc, ${statusRank} asc, order asc)[0...6] {
    ${pieceProjection}
  }
`;

export const pieceBySlugQuery = groq`
  *[_type == "piece" && slug.current == $slug][0] {
    ${pieceProjection}
  }
`;

export const pieceByIdQuery = groq`
  *[_type == "piece" && _id == $id][0] {
    ${pieceProjection}
  }
`;

export const pieceSlugsQuery = groq`
  *[_type == "piece" && defined(slug.current)].slug.current
`;

export const pageContentQuery = groq`
  *[_type == "pageContent"][0]{
    homeBrandStatement,
    studioBody,
    "studioImages": studioImages[]{
      _type,
      "asset": asset,
      alt,
      "lqip": asset->metadata.lqip
    },
    commissionBody
  }
`;
