import type { CollectionConfig } from 'payload';

export const Alerts: CollectionConfig = {
  slug: 'alerts',
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
    {
      name: 'urgency',
      type: 'select',
      options: [
        { label: 'Urgent', value: 'urgent' },
        { label: 'Warning', value: 'warning' },
        { label: 'Normal', value: 'normal' },
      ],
      defaultValue: 'normal',
    },
    { name: 'resolved', type: 'checkbox', defaultValue: false },
    {
      name: 'seniors',
      type: 'relationship',
      relationTo: 'seniors' as any,
      required: true,
    },
  ],
};
