import { useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const ADMIN_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5ODc0NmQyMC1lZTZjLTQzMjUtYWEwOC1lYzg2N2IxODM0ZmUiLCJlbWFpbCI6ImFkbWluQHJlbnRjYXIuY29tIiwiaWF0IjoxNzg3MzI0Mjc4LCJleHAiOjE3ODczMjUxNzh9.urswb6UoiBGuQZjHNWljyG85MZrPquIQEu9ujUIx5d8"
const API_URL = "https://rent-car-pkl.linkbee.id/api/vehicles"

interface FormInputs {
  name: string
  brand: string
  plateNumber: string
  transmission: "MANUAL" | "AUTOMATIC"
  categoryId: string
}

export default function VehicleAdd() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { register, handleSubmit } = useForm<FormInputs>()
  const navigate = useNavigate()

  const onSubmit = async (data: FormInputs) => {
    try {
      setIsSubmitting(true)

      await axios.post(API_URL, data, {
        headers: {
          Authorization: `Bearer ${ADMIN_TOKEN}`,
        },
      })

      // Redirect otomatis ke halaman daftar kendaraan
      navigate("/vehicles")
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "Gagal menambahkan kendaraan"
      alert(errorMessage)
    } finally {
      setIsSubmitting(false)
    }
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
            disabled={isSubmitting}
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
            disabled={isSubmitting}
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
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">
            Transmisi
          </label>
          <select
            {...register("transmission", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500"
            disabled={isSubmitting}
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
            disabled={isSubmitting}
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
          disabled={isSubmitting}
          className="mt-2 rounded-lg bg-blue-600 py-2.5 font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-400"
        >
          {isSubmitting ? "Menyimpan..." : "Simpan Kendaraan"}
        </button>
      </form>
    </div>
  )
}