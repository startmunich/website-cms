import {SplitHorizontalIcon} from '@sanity/icons/SplitHorizontal'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {textBlock} from './rich-text'

/**
 * Two blocks side by side, e.g. a portrait aftermovie next to the partner
 * logos, or text next to a photo. Stacks to one column on phones. Columns take
 * text, images, a video, partners or a card section, but not another
 * “Two columns”, so layouts never nest.
 */
const COLUMN_CONTENT = [
  textBlock,
  defineArrayMember({type: 'postImage'}),
  defineArrayMember({type: 'videoEmbed'}),
  defineArrayMember({type: 'partnerGrid'}),
  defineArrayMember({type: 'cardGrid'}),
  defineArrayMember({type: 'statsRow'}),
]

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
      of: COLUMN_CONTENT,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'right',
      title: 'Right column',
      type: 'array',
      of: COLUMN_CONTENT,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'ratio',
      title: 'Column widths',
      type: 'string',
      description: 'Narrow left suits a portrait video or a tall photo.',
      options: {
        list: [
          {title: 'Equal', value: 'equal'},
          {title: 'Narrow left, wide right', value: 'narrowLeft'},
          {title: 'Wide left, narrow right', value: 'narrowRight'},
        ],
        layout: 'radio',
      },
      initialValue: 'equal',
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
