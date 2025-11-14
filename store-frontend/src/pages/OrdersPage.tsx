'use client'

import { useQuery } from '@tanstack/react-query'
import { getOrdersByUser } from '../services/OrderService'
import type { Order } from '../types/Order'
import type { ApiResponse } from '../types/ApiResponse'

export default function OrderHistoryPage() {
  const { data, isLoading, isError } = useQuery<ApiResponse<Order[]>>({
    queryKey: ['orders'],
    queryFn: getOrdersByUser,
  })

  if (isLoading) return <p>Đang tải đơn hàng...</p>
  if (isError) return <p>Không thể tải đơn hàng. Vui lòng thử lại sau.</p>

  const orders = data?.data ?? []

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Lịch sử đơn hàng</h1>
      {orders.length === 0 ? (
        <p>Bạn chưa có đơn hàng nào.</p>
      ) : (
        <ul className="space-y-6">
          {orders.map((order) => (
            <li key={order.id} className="border rounded-lg p-4 shadow-sm">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">Mã đơn: #{order.id}</h2>
                <span className="text-sm text-gray-500">{new Date(order.create_at).toLocaleString()}</span>
              </div>
              <p className="text-sm text-gray-600">Trạng thái: {order.status}</p>
              <p className="text-sm text-gray-600">Tổng tiền: {order.totalPrice.toLocaleString()}đ</p>
              <p className="text-sm text-gray-600">Số lượng: {order.totalQuantity}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}