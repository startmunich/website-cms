import {BarChartIcon} from '@sanity/icons/BarChart'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** A row of big numbers, e.g. “250 hackers · 24 hours · 5 challenges”. */
export const statsRowType = defineType({
  name: 'statsRow',
  title: 'Key numbers',
  type: 'object',
  icon: BarChartIcon,
  fields: [
    defineField({
      name: 'stats',
      title: 'Numbers',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'stat',
          type: 'object',
          fields: [
            defineField({
              name: 'value',
              title: 'Value',
              type: 'string',
              description: 'e.g. 250 or 24h',
              validation: (rule) => rule.required().max(12),
            }),
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (rule) => rule.required().max(40),
            }),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
      validation: (rule) => rule.required().min(2).max(4),
    }),
  ],
  preview: {
    select: {stats: 'stats'},
    prepare: ({stats}) => ({
      title: 'Key numbers',
      subtitle: Array.isArray(stats)
        ? stats.map((s: {value?: string; label?: string}) => `${s.value} ${s.label}`).join(' · ')
        : '',
    }),
  },
})
