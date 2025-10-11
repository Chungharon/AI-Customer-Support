import { CollectionConfig } from 'payload';

export const Calls: CollectionConfig = {
  slug: 'calls',
  fields: [
    { name: 'title', type: 'text' },
    { name: 'date', type: 'date' },
    { name: 'duration', type: 'number', label: 'Duration (minutes)' },
    { name: 'notes', type: 'textarea' },
    { name: 'topics', type: 'array', fields: [{ name: 'topic', type: 'text' }] },
    {
      name: 'senior',
      type: 'relationship',
      relationTo: 'seniors',
      required: true,
    },
  ],
};
