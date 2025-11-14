import type { Product } from "./Product"

export type CartResponse={
    totalItem:number,
    products:Product[]
     totalPrice:number,
     totalQuantity:number
}