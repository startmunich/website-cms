import {LinkIcon} from '@sanity/icons/Link'
import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * Embedded LinkedIn posts. The website hides the whole section while the list
 * is empty, so it can sit in a post as a placeholder until the links arrive.
 */
export const linkedinPostsType = defineType({
  name: 'linkedinPosts',
  title: 'LinkedIn posts',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'From LinkedIn',
    }),
    defineField({
      name: 'posts',
      title: 'Post links',
      type: 'array',
      description:
        'Paste the post URL (…/feed/update/urn:li:activity:… or …/posts/…). The section stays hidden while this is empty.',
      of: [
        defineArrayMember({
          type: 'url',
          validation: (rule) =>
            rule
              .uri({scheme: ['https']})
              .custom((value) =>
                !value || /(^|\.)linkedin\.com$/.test(new URL(value).hostname)
                  ? true
                  : 'Must be a linkedin.com link',
              ),
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', posts: 'posts'},
    prepare: ({title, posts}) => ({
      title: title || 'LinkedIn posts',
      subtitle:
        Array.isArray(posts) && posts.length ? `${posts.length} posts` : 'Placeholder (hidden)',
    }),
  },
})
