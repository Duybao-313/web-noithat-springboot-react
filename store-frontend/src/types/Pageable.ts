export type Pageables = {
  currentPage: number;        // Số trang hiện tại (bắt đầu từ 0)
  pageSize: number;           // Số phần tử mỗi trang
  totalPages: number;         // Tổng số trang
  totalElements: number;      // Tổng số phần tử
  isFirst: boolean;           // Có phải trang đầu không
  isLast: boolean;            // Có phải trang cuối không
  sortField?: string;         // Trường đang sắp xếp (nếu có)
  sortDirection?: 'asc' | 'desc'; 
};