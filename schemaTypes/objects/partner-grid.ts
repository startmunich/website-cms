import {UsersIcon} from '@sanity/icons/Users'
import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * A logo wall of partners. Pick existing partners from the Partner list, or add
 * a one-off logo for a partner that should not appear on /partners.
 */
export const partnerGridType = defineType({
  name: 'partnerGrid',
  title: 'Partners',
  type: 'object',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'Thank you to our partners',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'partners',
      title: 'Partners',
      type: 'array',
      of: [
        defineArrayMember({type: 'reference', to: [{type: 'partner'}], title: 'Existing partner'}),
        defineArrayMember({
          name: 'customPartner',
          title: 'Other partner',
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              title: 'Name',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'logo',
              title: 'Logo',
              type: 'image',
              description:
                'Prefer a transparent logo that reads on a dark background. Without a logo the name is shown instead.',
              validation: (rule) => rule.required().warning('Add a logo if you have one'),
            }),
            defineField({name: 'url', title: 'Website', type: 'url'}),
            defineField({
              name: 'role',
              title: 'Role',
              type: 'string',
              description:
                'Partners with the same role are grouped under it, e.g. “Challenge partners” or “Food & drinks”.',
            }),
          ],
          preview: {select: {title: 'name', subtitle: 'role', media: 'logo'}},
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: {title: 'heading', partners: 'partners'},
    prepare: ({title, partners}) => ({
      title,
      subtitle: `${Array.isArray(partners) ? partners.length : 0} partners`,
    }),
  },
})
