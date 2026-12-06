import {ThListIcon} from '@sanity/icons/ThList'
import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * A titled set of cards, each with an optional photo. Generic on purpose: the
 * same block is the food section, the prize list, or the challenge overview.
 */
export const cardGridType = defineType({
  name: 'cardGrid',
  title: 'Card section',
  type: 'object',
  icon: ThListIcon,
  description: 'A heading with a row of cards, e.g. food, prizes or challenges.',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Small label above the heading.',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3}),
    defineField({
      name: 'size',
      title: 'Card size',
      type: 'string',
      description: 'Compact fits more, smaller cards in a row, e.g. for a food or sponsor list.',
      options: {
        list: [
          {title: 'Regular', value: 'regular'},
          {title: 'Compact', value: 'compact'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'regular',
    }),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'card',
          title: 'Card',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
            defineField({
              name: 'credit',
              title: 'By',
              type: 'string',
              description: 'Optional maker or supplier, e.g. “momento – italian way of life”.',
            }),
            defineField({
              name: 'link',
              title: 'Link',
              type: 'url',
              description: 'Optional website or Instagram of the maker.',
              validation: (rule) => rule.uri({scheme: ['https']}),
            }),
            defineField({name: 'image', title: 'Image', type: 'postImage'}),
          ],
          preview: {select: {title: 'title', subtitle: 'text', media: 'image'}},
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
  },
})
