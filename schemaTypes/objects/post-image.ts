import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

/**
 * An image inside a post. Alt text is required because these images carry
 * content (a photo of the stage, the food, the winners), not decoration.
 */
export const postImageType = defineType({
  name: 'postImage',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description:
        'Describe what the photo shows for people who cannot see it, e.g. “Teams pitching on the Audimax stage”.',
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      description: 'Optional short line shown under the image.',
      validation: (rule) => rule.max(140),
    }),
  ],
  preview: {
    select: {title: 'caption', subtitle: 'alt', media: 'asset'},
    prepare: ({title, subtitle, media}) => ({title: title || subtitle || 'Image', media}),
  },
})
