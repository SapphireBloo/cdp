export type GalleryItem = {
  _id: string
  title?: string
  category?: 'repair' | 'performance' | 'transmission' | 'fleet'
  description?: string
  date?: string
  images?: Array<{
    asset?: {
      _id: string
      url: string
      metadata?: {
        lqip?: string
        dimensions?: { width: number; height: number }
      }
    }
  }>
}

export type Review = {
  _id: string
  customerName?: string
  rating?: number
  reviewText?: string
  date?: string
}