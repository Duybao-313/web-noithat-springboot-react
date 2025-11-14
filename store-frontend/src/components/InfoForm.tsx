import { useForm } from "react-hook-form";
import type { UserUpdateInfoRequest } from "../types/UserUpdateInfoRequest";
import { useQuery } from "@tanstack/react-query";
import type { User } from "../types/User";
import { getUserInfo } from "../services/UserService";
import { useEffect } from "react";
const InfoForm = ({
  onSubmit,
}: {
  onSubmit: (data: UserUpdateInfoRequest) => void;
}) => {

const {
  data:user
}=useQuery<User>({queryKey:["user"],queryFn:getUserInfo});
  console.log(user);
  const {
    register,
    handleSubmit,
    reset,
    // formState: { errors },
  } = useForm<UserUpdateInfoRequest>({
    defaultValues: {
      fullName: user?.fullName || "",
      email: user?.email || "",
      phone: user?.phone || "",
      address: user?.address || "",
    },
  });
 // ✅ Cập nhật form khi có dữ liệu user
  useEffect(() => {
    if (user) {
      reset({
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        address: user.address,
      });
    }
  }, [user, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto mt-16 max-w-xl sm:mt-20"
    >
 
      <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="first-name"
            className="block text-sm/6 font-semibold text-gray-900"
          >
            Tên đầy đủ
          </label>
          <div className="mt-2.5">
            <input
              {...register("fullName", { required: true })}
              type="text"
              className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
            />
          </div>
        </div>

       
        <div className="sm:col-span-2">
          <label
            htmlFor="email"
            className="block text-sm/6 font-semibold text-gray-900"
          >
            Email
          </label>
          <div className="mt-2.5">
            <input
              {...register("email", { required: true })}
              type="email"
              className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="email"
            className="block text-sm/6 font-semibold text-gray-900"
          >
            dia chi
          </label>
          <div className="mt-2.5">
            <input
              id="address"
              {...register("address")}
              type="text"
              className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
            />
          </div>
        </div>
            <div className="sm:col-span-2">
          <label
            htmlFor="first-name"
            className="block text-sm/6 font-semibold text-gray-900"
          >
            SDT
          </label>
          <div className="mt-2.5">
            <input
              {...register("phone", { required: true })}
              type="text"
              className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
            />
          </div>
        </div>
      </div>
      <div className="mt-10">
        <button
          type="submit"
          className="block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Caap nhat
        </button>
      </div>
    </form>
  );
};

export default InfoForm;
