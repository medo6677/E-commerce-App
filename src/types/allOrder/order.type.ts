import { Brand } from "../productCard/brand"
import { Category } from "../productCard/category"
import { SubcategoryT } from "../productCard/subcategory"

export type OrdersT = OrderT[]

export interface OrderT {
  taxPrice: number
  shippingPrice: number
  totalOrderPrice: number
  paymentMethodType: string
  isPaid: boolean
  isDelivered: boolean
  _id: string
  user: User
  cartItems: CartItem[]
  paidAt?: string
  createdAt: string
  updatedAt: string
  id: number
  __v: number
  shippingAddress?: ShippingAddress
}
export interface ShippingAddress {
  city: string
  details: string
  phone: string
}

export interface User {
  _id: string
  name: string
  email: string
  phone: string
}

export interface CartItem {
  count: number
  _id: string
  product: Product
  price: number
}

export interface Product {
  subcategory: SubcategoryT[]
  ratingsQuantity: number
  _id: string
  title: string
  imageCover: string
  category: Category
  brand: Brand
  ratingsAverage: number
  id: string
}


