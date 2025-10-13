import type { CollectionConfig } from 'payload';

export const Trends: CollectionConfig = {
  slug: 'trends',
  admin: {
    useAsTitle: 'weekOf',
    defaultColumns: ['weekOf', 'senior', 'sleepHours', 'meals', 'moodLevel'],
  },
  fields: [
    {
      name: 'senior',
      type: 'relationship',
      relationTo: 'seniors' as any,
      required: true,
      label: 'Senior',
    },
    {
      name: 'weekOf',
      type: 'date',
      required: true,
      label: 'Week Starting',
      admin: {
        description: 'Start date of the week this data represents',
      },
    },
    {
      name: 'sleepHours',
      type: 'number',
      label: 'Average Sleep Hours',
      min: 0,
      max: 24,
    },
    {
      name: 'meals',
      type: 'number',
      label: 'Meals Per Day (avg)',
      min: 0,
      max: 10,
    },
    {
      name: 'moodLevel',
      type: 'number',
      label: 'Average Mood (1–10)',
      min: 1,
      max: 10,
    },
    {
      name: 'exerciseMinutes',
      type: 'number',
      label: 'Exercise (minutes/day)',
      min: 0,
    },
    {
      name: 'steps',
      type: 'number',
      label: 'Steps (avg/day)',
      min: 0,
    },
    {
      name: 'notes',
      type: 'textarea',
      label: 'Additional Notes',
    },
  ],
  timestamps: true,
};
