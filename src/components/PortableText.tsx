import {
  PortableText as PortableTextBase,
  type PortableTextComponents,
} from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/react';

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="font-sans text-body text-bone/80 mb-6 last:mb-0">{children}</p>
    ),
  },
  marks: {
    em: ({ children }) => <em className="italic">{children}</em>,
    strong: ({ children }) => <strong className="font-medium text-bone">{children}</strong>,
  },
};

export function PortableText({ value }: { value?: PortableTextBlock[] }) {
  if (!value?.length) return null;
  return <PortableTextBase value={value} components={components} />;
}
