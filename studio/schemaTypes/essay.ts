// One Journal essay. Validation enforces the house punctuation rules from the Brand Foundation.
import { defineField, defineType, type Rule } from 'sanity';

const houseStyle = (value?: string) => {
  if (!value) return true;
  if (/[—–]/.test(value)) return 'House style: no em dashes or en dashes. Use a full stop, comma or colon.';
  if (value.includes(';')) return 'House style: no semicolons.';
  if (/\w-\w/.test(value)) return 'House style: no hyphens in copy.';
  return true;
};

const blockStyle = (blocks?: { children?: { text?: string }[] }[]) => {
  const text = (blocks ?? []).flatMap((b) => b.children ?? []).map((c) => c.text ?? '').join(' ');
  return houseStyle(text);
};

export const essay = defineType({
  name: 'essay',
  title: 'Essay',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r: Rule) => r.required().max(90).custom(houseStyle) }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title', maxLength: 80, slugify: (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().split(/\s+/).slice(0, 8).join('') }, validation: (r: Rule) => r.required() }),
    defineField({ name: 'author', type: 'string', initialValue: 'Ilachi Vinit Nagada', validation: (r: Rule) => r.required() }),
    defineField({ name: 'publishedAt', title: 'Publish date', type: 'datetime', validation: (r: Rule) => r.required() }),
    defineField({
      name: 'category',
      type: 'string',
      options: { list: ['Strategy', 'Brand', 'Growth', 'Content', 'Performance', 'PR', 'Founder marketing'] },
      validation: (r: Rule) => r.required(),
    }),
    defineField({ name: 'excerpt', type: 'text', rows: 3, description: 'One or two sentences for the Journal list.', validation: (r: Rule) => r.required().max(220).custom(houseStyle) }),
    defineField({ name: 'seoDescription', title: 'Search description', type: 'text', rows: 2, description: '140 to 160 characters. Leave empty to use the excerpt.', validation: (r: Rule) => r.max(165).custom(houseStyle) }),
    defineField({ name: 'coverImage', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt text', validation: (r: Rule) => r.required() })] }),
    defineField({
      name: 'body',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading', value: 'h2' },
            { title: 'Subheading', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
        },
        { type: 'image', fields: [defineField({ name: 'alt', type: 'string', validation: (r: Rule) => r.required() }), defineField({ name: 'caption', type: 'string' })] },
      ],
      validation: (r: Rule) => r.required().custom(blockStyle as any),
    }),
  ],
  orderings: [{ title: 'Newest first', name: 'publishedDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'category' } },
});
