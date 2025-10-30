export interface Product {
  id: string
  name: string
  shortDescription: string
  longDescription: string
  price: number
  compareAtPrice?: number
  category: string
  image: string
  badge?: string
  rating?: number
}

export interface CartItem {
  productId: string
  quantity: number
}
