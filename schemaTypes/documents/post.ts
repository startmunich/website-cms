import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'

import {textBlock} from '../objects/rich-text'

export const postType = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The headline of the post, as it will appear on the website.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title'},
      description: 'The URL for this post. Generated automatically from the title.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'News', value: 'news'},
          {title: 'Blog Post', value: 'blogPost'},
          {title: 'Other', value: 'other'},
        ],
        layout: 'radio',
      },
      description: 'What type of content this post is. Used to filter posts on the website.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short description',
      type: 'text',
      rows: 3,
      description:
        'A brief summary of the post shown alongside the heading. Keep it short and informative.',
      validation: (rule) =>
        rule.required().max(280).warning('Keep it under 280 characters for best results'),
    }),
    defineField({
      name: 'image',
      title: 'Main image',
      type: 'image',
      options: {hotspot: true},
      description: 'The cover image displayed at the top of the post.',
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          description: 'Describe what the photo shows for people who cannot see it.',
          validation: (rule) => rule.max(160).warning('Add alt text for accessibility'),
        }),
      ],
    }),
    defineField({
      name: 'theme',
      title: 'Look',
      type: 'string',
      description:
        'Render the post in a sub-brand’s colours, e.g. START Hack for a hackathon recap. Defaults to START Munich.',
      options: {
        list: [
          {title: 'START Munich', value: 'default'},
          {title: 'START Hack Munich', value: 'rtsh'},
          {title: 'START Labs', value: 'labs'},
          {title: 'Road to START Summit', value: 'rtss'},
        ],
        layout: 'radio',
      },
      initialValue: 'default',
    }),
    defineField({
      name: 'body',
      title: 'Content',
      type: 'array',
      of: [
        textBlock,
        defineArrayMember({type: 'postImage'}),
        defineArrayMember({type: 'videoEmbed'}),
        defineArrayMember({type: 'imageGallery'}),
        defineArrayMember({type: 'twoColumn'}),
        defineArrayMember({type: 'statsRow'}),
        defineArrayMember({type: 'cardGrid'}),
        defineArrayMember({type: 'partnerGrid'}),
        defineArrayMember({type: 'linkedinPosts'}),
        defineArrayMember({type: 'callToAction'}),
      ],
      description:
        'The main content of the post. Use the + button to add videos, galleries, partner logos, card sections and more.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      description: 'When the post is published. Defaults to today.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{type: 'author'}],
      description:
        'The person credited as the author of this post. Choose an existing author or create a new one.',
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [
    {
      title: 'Publish date, new',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'image',
    },
    prepare(selection) {
      const {title, author, media} = selection
      return {title, subtitle: author, media}
    },
  },
})
