import {PlayIcon} from '@sanity/icons/Play'
import {defineField, defineType} from 'sanity'

const EMBED_HOSTS = ['youtube.com', 'youtu.be', 'vimeo.com', 'drive.google.com']

/**
 * A video in a post: either a YouTube / Vimeo / Google Drive link, or an MP4
 * uploaded straight to Sanity (better for short aftermovies: no third-party
 * player, no cookie banner).
 */
export const videoEmbedType = defineType({
  name: 'videoEmbed',
  title: 'Video',
  type: 'object',
  icon: PlayIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description:
        'What the video is, e.g. “START Hack Munich 2026 aftermovie”. Read by screen readers.',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'file',
      title: 'Video file',
      type: 'file',
      options: {accept: 'video/mp4,video/webm'},
      description: 'Upload an MP4. Leave empty if you use a link instead.',
    }),
    defineField({
      name: 'url',
      title: 'Video link',
      type: 'url',
      description: 'A YouTube, Vimeo or Google Drive link. Used when no file is uploaded.',
      validation: (rule) =>
        rule.uri({scheme: ['https']}).custom((value) => {
          if (!value) return true
          const host = new URL(value).hostname.replace(/^www\./, '')
          return EMBED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))
            ? true
            : 'Use a YouTube, Vimeo or Google Drive link'
        }),
    }),
    defineField({
      name: 'orientation',
      title: 'Format',
      type: 'string',
      description:
        'Portrait for phone-shot reels (9:16). Put a portrait video in a “Two columns” block to use the space next to it.',
      options: {
        list: [
          {title: 'Landscape (16:9)', value: 'landscape'},
          {title: 'Portrait (9:16)', value: 'portrait'},
          {title: 'Square (1:1)', value: 'square'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'landscape',
    }),
    defineField({
      name: 'poster',
      title: 'Poster image',
      type: 'image',
      description: 'Shown before an uploaded video plays.',
      hidden: ({parent}) => !parent?.file,
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      validation: (rule) => rule.max(140),
    }),
  ],
  validation: (rule) =>
    rule.custom((value: {file?: unknown; url?: string} | undefined) =>
      value?.file || value?.url ? true : 'Upload a video file or paste a link',
    ),
  preview: {
    select: {title: 'title', subtitle: 'url'},
    prepare: ({title, subtitle}) => ({title, subtitle: subtitle || 'Uploaded video'}),
  },
})
