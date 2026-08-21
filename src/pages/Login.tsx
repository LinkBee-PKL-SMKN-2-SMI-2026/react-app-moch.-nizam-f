import { useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "../stores/useAuthStore"
import api from "../services/api"

interface LoginInputs {
  email: string
  password: string
}

export default function Login() {
  const { register, handleSubmit } = useForm<LoginInputs>()
  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const onSubmit = async (data: LoginInputs) => {
    try {
      setIsLoading(true)
      const response = await api.post("/auth/login", data)
      const token = response.data.data.accessToken
      login(token)
      navigate("/vehicles")
    } catch (err: any) {
      alert(err.response?.data?.message || "Login gagal! Periksa email dan password.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">
        <h1 className="mb-6 text-2xl font-bold text-slate-800">Login Admin</h1>
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-slate-600">Email</label>
          <input
            type="email"
            {...register("email", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500"
            placeholder="admin@rentcar.com"
          />
        </div>
        <div className="mb-6">
          <label className="mb-1 block text-sm font-medium text-slate-600">Password</label>
          <input
            type="password"
            {...register("password", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500"
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-blue-600 py-2.5 font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-400"
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  )
}