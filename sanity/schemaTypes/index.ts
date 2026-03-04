import { type SchemaTypeDefinition } from 'sanity'
import galleryItem from './galleryItem'
import review from './review'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [galleryItem, review],
}