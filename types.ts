export interface ProfilePhoto {
  url: string
  imgix_url: string
}

export interface FeaturedImage {
  url: string
  imgix_url: string
}

export interface Author {
  id: string
  slug: string
  title: string
  type: 'authors'
  metadata: {
    full_name: string
    bio?: string
    profile_photo?: ProfilePhoto
    email?: string
  }
}

export interface Category {
  id: string
  slug: string
  title: string
  type: 'categories'
  metadata: {
    name: string
    description?: string
  }
}

export interface Post {
  id: string
  slug: string
  title: string
  type: 'posts'
  metadata: {
    excerpt?: string
    content?: string
    featured_image?: FeaturedImage
    author?: Author
    category?: Category
    published_date?: string
  }
}