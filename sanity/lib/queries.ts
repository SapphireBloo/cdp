import { groq } from 'next-sanity'

export const featuredGalleryQuery = groq`
  *[_type == "galleryItem" && featured == true] | order(date desc) [0...8]{
    _id,
    title,
    category,
    description,
    date,
    images[]{
      asset->{_id, url, metadata{lqip, dimensions}}
    }
  }
`

export const galleryQuery = groq`
  *[_type == "galleryItem"] | order(date desc){
    _id,
    title,
    category,
    description,
    date,
    images[]{
      asset->{_id, url, metadata{lqip, dimensions}}
    }
  }
`

export const featuredReviewsQuery = groq`
  *[_type == "review" && featured == true] | order(date desc) [0...6]{
    _id,
    customerName,
    rating,
    reviewText,
    date
  }
`

export const reviewsQuery = groq`
  *[_type == "review"] | order(date desc){
    _id,
    customerName,
    rating,
    reviewText,
    date
  }
`