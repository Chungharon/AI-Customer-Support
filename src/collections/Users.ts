import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      unique: false,
    },
    {
      name: 'username',
      type: 'text',
      required: true,
      unique: true, 
      minLength: 3,
      maxLength: 20,
    }
  ],
}