import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "../services/api"

interface FormInputs {
  name: string
  brand: string
  plateNumber: string
  transmission: "MANUAL" | "AUTOMATIC"
  categoryId: string
}

export default function VehicleAdd() {
  const { register, handleSubmit } = useForm<FormInputs>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const addMutation = useMutation({
    mutationFn: async (data: FormInputs) => {
      await api.post("/vehicles", data)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vehicles"] })
      navigate("/vehicles")
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || "Gagal menambahkan kendaraan")
    },
  })

  const onSubmit = (data: FormInputs) => {
    addMutation.mutate(data)
  }

  return (
    <div className="max-w-xl rounded-xl bg-white p-6 shadow-md">
      <h1 className="mb-6 text-2xl font-bold text-slate-800">
        Tambah Kendaraan Baru
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">
            Nama Kendaraan
          </label>
          <input
            {...register("name", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500"
            placeholder="Misal: Civic"
            disabled={addMutation.isPending}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">
            Merek
          </label>
          <input
            {...register("brand", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500"
            placeholder="Misal: Honda"
            disabled={addMutation.isPending}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">
            Nomor Plat
          </label>
          <input
            {...register("plateNumber", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500"
            placeholder="Misal: B 1234 ABC"
            disabled={addMutation.isPending}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">
            Transmisi
          </label>
          <select
            {...register("transmission", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500"
            disabled={addMutation.isPending}
          >
            <option value="">Pilih Transmisi...</option>
            <option value="MANUAL">MANUAL</option>
            <option value="AUTOMATIC">AUTOMATIC</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">
            Kategori
          </label>
          <select
            {...register("categoryId", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500"
            disabled={addMutation.isPending}
          >
            <option value="">Pilih Kategori...</option>
            <option value="7fdb7fdb-4a93-4c78-858b-32c6457aa15b">Sedan</option>
            <option value="38c39f36-bc42-4d60-b33e-63c31be26320">MPV</option>
            <option value="04cc14b0-6964-497a-b30f-57e37f5c26d6">SUV</option>
            <option value="239c63b2-a2e8-41cf-ad50-d0dd2fc44ed8">Pickup</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={addMutation.isPending}
          className="mt-2 rounded-lg bg-blue-600 py-2.5 font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-400"
        >
          {addMutation.isPending ? "Menyimpan..." : "Simpan Kendaraan"}
        </button>
      </form>
    </div>
  )
}