import {SplitHorizontalIcon} from '@sanity/icons/SplitHorizontal'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {textBlock} from './rich-text'

/**
 * Text next to a photo (or next to more text). Stacks to one column on phones.
 * The columns only take plain rich text and images, not further layout blocks,
 * so a post can never nest layouts inside layouts.
 */
export const twoColumnType = defineType({
  name: 'twoColumn',
  title: 'Two columns',
  type: 'object',
  icon: SplitHorizontalIcon,
  fields: [
    defineField({
      name: 'left',
      title: 'Left column',
      type: 'array',
      of: [textBlock, defineArrayMember({type: 'postImage'})],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'right',
      title: 'Right column',
      type: 'array',
      of: [textBlock, defineArrayMember({type: 'postImage'})],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'verticalAlign',
      title: 'Vertical alignment',
      type: 'string',
      options: {
        list: [
          {title: 'Top', value: 'start'},
          {title: 'Center', value: 'center'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'center',
    }),
  ],
  preview: {
    prepare: () => ({title: 'Two columns'}),
  },
})
