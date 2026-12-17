import {LaunchIcon} from '@sanity/icons/Launch'
import {defineField, defineType} from 'sanity'

/** A highlighted box with one button, e.g. “Join the 2027 waitlist”. */
export const callToActionType = defineType({
  name: 'callToAction',
  title: 'Call to action',
  type: 'object',
  icon: LaunchIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'text', title: 'Text', type: 'text', rows: 2}),
    defineField({
      name: 'label',
      title: 'Button label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Button link',
      type: 'url',
      validation: (rule) => rule.required().uri({scheme: ['https', 'mailto'], allowRelative: true}),
    }),
  ],
  preview: {select: {title: 'heading', subtitle: 'label'}},
})
