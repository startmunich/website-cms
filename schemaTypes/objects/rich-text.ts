import {defineArrayMember} from 'sanity'

/**
 * The text block shared by every rich-text field on a post: paragraphs, two
 * heading levels, quotes, lists, and bold/italic/links.
 *
 * H1 is deliberately missing: the post title is the page's only H1, so a second
 * one in the body would break the document outline.
 */
export const textBlock = defineArrayMember({
  type: 'block',
  styles: [
    {title: 'Normal', value: 'normal'},
    {title: 'Heading', value: 'h2'},
    {title: 'Subheading', value: 'h3'},
    {title: 'Quote', value: 'blockquote'},
  ],
  lists: [
    {title: 'Bullets', value: 'bullet'},
    {title: 'Numbered', value: 'number'},
  ],
  marks: {
    decorators: [
      {title: 'Bold', value: 'strong'},
      {title: 'Italic', value: 'em'},
    ],
    annotations: [
      {
        name: 'link',
        type: 'object',
        title: 'Link',
        fields: [
          {
            name: 'href',
            type: 'url',
            title: 'URL',
            validation: (rule) =>
              rule.uri({scheme: ['https', 'http', 'mailto'], allowRelative: true}),
          },
        ],
      },
    ],
  },
})
