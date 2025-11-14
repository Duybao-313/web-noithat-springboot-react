import { useNavigate } from "react-router-dom";
import {  handleLogin } from "../services/UserService";
import LoginForm from "../components/LoginForm";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

const Login = () => {
  const navigate = useNavigate();
  const queryclient= useQueryClient();
  const onSubmit = async (data: { username: string; password: string }) => {
    try {
      const result = await handleLogin(data); // ✅ gọi service

      localStorage.setItem("jwt", result.data.jwt);
      localStorage.setItem("role", result.data.role);

      toast.success("dang nhap thanh cong");
      if (localStorage.getItem("role") =="ROLE_ADMIN") {
        navigate("/admin");
      } else {
        navigate("/products");
        queryclient.invalidateQueries({queryKey:["user"]});
      }
    } catch (err) {
      console.error("Lỗi đăng nhập:", err);
      toast.error("dang nhap that bai" + err);
    }
  };

  return (
    <>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900 dark:text-white">
            Sign in to your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <LoginForm onSubmit={onSubmit} />

          <p className="mt-10 text-center text-sm/6 text-gray-500 dark:text-gray-400">
            Not a member?
            <a
              href="#"
              className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              Start a 14 day free trial
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
