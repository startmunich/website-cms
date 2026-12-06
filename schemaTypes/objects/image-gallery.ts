import {ImagesIcon} from '@sanity/icons/Images'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** A grid of photos. The first image can be shown large as a lead photo. */
export const imageGalleryType = defineType({
  name: 'imageGallery',
  title: 'Image gallery',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Optional heading above the gallery.',
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [defineArrayMember({type: 'postImage'})],
      options: {layout: 'grid'},
      validation: (rule) => rule.required().min(2),
    }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          {title: 'Grid', value: 'grid'},
          {title: 'Lead photo + grid', value: 'featured'},
        ],
        layout: 'radio',
      },
      initialValue: 'grid',
    }),
  ],
  preview: {
    select: {title: 'heading', images: 'images', media: 'images.0'},
    prepare: ({title, images, media}) => ({
      title: title || 'Image gallery',
      subtitle: `${Array.isArray(images) ? images.length : 0} images`,
      media,
    }),
  },
})
