import { useState } from "react";
import {
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,

} from "@headlessui/react";
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/outline";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCategories } from "../services/CategoryService";
import { Link } from "react-router-dom";
import type { Category } from "../types/Category";
import type { User } from "../types/User";
import { getUserInfo } from "../services/UserService";
import toast from "react-hot-toast";
import { getCartByUser } from "../services/CartService";
import ProductCart from "./ProductCart";

const Navigation = () => {
  const [, /*open*/ setOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);

  const queryclient = useQueryClient();
  const {
    data: categories,
    isLoading,
    isError,
    error,
  } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
  const { data: user } = useQuery<User>({
    queryKey: ["user"],
    queryFn: getUserInfo,
  });
  const { data: cart } = useQuery({
    queryKey: ["cart"],
    queryFn: getCartByUser,
  });
  console.log(cart);
  if (isLoading) return <p>Đang tải sản phẩm...</p>;
  if (isError) return <p>Lỗi: {(error as Error).message}</p>;

  const handleLogout = (): void => {
    localStorage.removeItem("jwt");
    toast.success("da dang xuat");
    queryclient.removeQueries({ queryKey: ["user"] });
  };
  console.log(user);
  return (
    <div className="bg-white">
      <header className="relative bg-white">
        <p className="flex h-10 items-center justify-center bg-indigo-600 px-4 text-sm font-medium text-white sm:px-6 lg:px-8">
          My store
        </p>

        <nav
          aria-label="Top"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="border-b border-gray-200">
            <div className="flex h-16 items-center">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="relative rounded-md bg-white p-2 text-gray-400 lg:hidden"
              >
                <span className="absolute -inset-0.5" />
                <span className="sr-only">Open menu</span>
                <Bars3Icon aria-hidden="true" className="size-6" />
              </button>

              {/* Logo */}
              <div className="ml-4 flex lg:ml-0">
                <a href="#">
                  <span className="sr-only">Your Company</span>
                  <img
                    alt=""
                    src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                    className="h-8 w-auto"
                  />
                </a>
              </div>

              {/* Flyout menus */}
              <PopoverGroup className="hidden lg:ml-8 lg:block lg:self-stretch">
                <div className="flex h-full space-x-8">
                  <div className="flex items-center">
                    <Link
                      to="/"
                      className="text-sm font-medium text-gray-700 hover:text-gray-800 transition-colors duration-200 ease-out"
                    >
                      Trang chủ
                    </Link>
                  </div>
                  <Popover key="dau" className="flex">
                    {({ close }) => (
                      <>
                        <div className="relative flex items-center">
                          <PopoverButton className="group relative flex items-center justify-center text-sm font-medium text-gray-700 transition-colors duration-200 ease-out hover:text-gray-800 data-open:text-indigo-600">
                            Danh mục
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-0 -bottom-px z-30 h-0.5 transition duration-200 ease-out group-data-open:bg-indigo-600"
                            />
                          </PopoverButton>
                        </div>
                        <PopoverPanel
                          transition
                          className="absolute inset-x-0 top-full z-20 w-full bg-white text-sm text-gray-500 transition data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
                        >
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 top-1/2 bg-white shadow-sm"
                          />
                          <div className="relative bg-white">
                            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                              <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-16">
                                <div className="col-start-2 grid grid-cols-2 gap-x-8">
                                  <div className="group relative text-base sm:text-sm">
                                    <img
                                      src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                                      className="aspect-square w-full rounded-lg bg-gray-100 object-cover group-hover:opacity-75"
                                    />
                                    <a className="mt-6 block font-medium text-gray-900">
                                      <span
                                        aria-hidden="true"
                                        className="absolute inset-0 z-10"
                                      />
                                      Ghế Sofa góc L
                                    </a>
                                    <p aria-hidden="true" className="mt-1">
                                      Shop now
                                    </p>
                                  </div>
                                  <div className="group relative text-base sm:text-sm">
                                    <img
                                      src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                                      className="aspect-square w-full rounded-lg bg-gray-100 object-cover group-hover:opacity-75"
                                    />
                                    <a className="mt-6 block font-medium text-gray-900">
                                      <span
                                        aria-hidden="true"
                                        className="absolute inset-0 z-10"
                                      />
                                      Ghế Sofa góc L
                                    </a>
                                    <p aria-hidden="true" className="mt-1">
                                      Shop now
                                    </p>
                                  </div>
                                </div>

                                <div className="row-start-1 grid grid-cols-3 gap-x-8 gap-y-10 text-l">
                                  <div>
                                    <p
                                      key="cacloai"
                                      className="font-medium text-gray-900"
                                    >
                                      Các Loại
                                    </p>
                                    {/* cac loai danh muc */}
                                    <ul
                                      role="list"
                                      className="mt-6 space-y-6 sm:mt-4 sm:space-y-4"
                                    >
                                      {categories?.map((category) => (
                                        <li key={category.id} className="flex">
                                          <Link
                                            to={`/products/category/${category.id}`}
                                            className="hover:text-gray-800"
                                            onClick={() => close()}
                                          >
                                            {category.name}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </PopoverPanel>
                      </>
                    )}
                  </Popover>
                  <div className="flex items-center">
                    <Link
                      to="/Order"
                      className="text-sm font-medium text-gray-700 hover:text-gray-800 transition-colors duration-200 ease-out"
                    >
                      Đơn hàng đã đặt
                    </Link>
                  </div>
                </div>
              </PopoverGroup>

              <div className="ml-auto flex items-center">
                {user ? (
                  <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:space-x-6">
                    <Link
                      to={`/information/${user?.user_id}`}
                      className="text-sm font-medium text-gray-700 hover:text-gray-800"
                    >
                      {user?.fullName}
                    </Link>
                    <span aria-hidden="true" className="h-6 w-px bg-gray-200" />
                    <Link
                      to="/information"
                      className="text-sm font-medium text-gray-700 hover:text-gray-800"
                    >
                      {user?.phone}
                    </Link>
                    <span aria-hidden="true" className="h-6 w-px bg-gray-200" />
                    <Link
                      to="/"
                      onClick={handleLogout}
                      className="text-sm font-medium text-gray-700 hover:text-gray-800"
                    >
                      Đăng xuất
                    </Link>
                  </div>
                ) : (
                  <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:space-x-6">
                    <Link
                      to="/login"
                      className="text-sm font-medium text-gray-700 hover:text-gray-800"
                    >
                      Đăng nhập
                    </Link>
                    <span aria-hidden="true" className="h-6 w-px bg-gray-200" />
                    <Link
                      to="/register"
                      className="text-sm font-medium text-gray-700 hover:text-gray-800"
                    >
                      Đăng ký
                    </Link>
                  </div>
                )}

                {/* Search */}
                <div className="flex lg:ml-6">
                  <a href="#" className="p-2 text-gray-400 hover:text-gray-500">
                    <span className="sr-only">Tìm kiếm</span>
                    <MagnifyingGlassIcon
                      aria-hidden="true"
                      className="size-6"
                    />
                  </a>
                </div>

                {/* Cart */}
                <div className="ml-4 flow-root lg:ml-6">
                  <a href="#" className="group -m-2 flex items-center p-2">
                    <ShoppingBagIcon
                    onClick={() => setCartOpen(true)}
                      aria-hidden="true"
                      className="size-6 shrink-0 text-gray-400 group-hover:text-gray-500"
                    />
                    {/* <button
                      
                      className="size-6 shrink-0 text-gray-400 group-hover:text-gray-500"
                    >
                      Mở giỏ hàng
                    </button> */}

                    <ProductCart open={cartOpen} setOpen={setCartOpen} />
                    <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                      {cart?.data?.totalItem}
                    </span>
                    <span className="sr-only">items in cart, view bag</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    
    </div>
  );
};

export default Navigation;
