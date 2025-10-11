import type { CollectionConfig } from 'payload';

export const Seniors: CollectionConfig = {
  slug: 'seniors',
  admin: {
    useAsTitle: 'name',
  },
    fields: [
        {
            name: 'name',
            type: 'text',
            required: true,
        },
        {
            name: 'age',
            type: 'number',
        },
        {
            name: 'location',
            type: 'text',
        },
        {
            name: 'languages',
            type: 'text',
        },
        {
            name: 'livingStatus',
            type: 'text',
            label: 'Living Situation',
        },
        {
            name: 'wellnessScore',
            type: 'number',
            min: 0,
            max: 10,
        },
        {
            name: 'carer',
            type: 'relationship',
            relationTo: 'users',
            required: true,
        }
    ]
}