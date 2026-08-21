import { useState } from "react"
import axios from "axios"
import type { Vehicle } from "../types/vehicle"

const ADMIN_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5ODc0NmQyMC1lZTZjLTQzMjUtYWEwOC1lYzg2N2IxODM0ZmUiLCJlbWFpbCI6ImFkbWluQHJlbnRjYXIuY29tIiwiaWF0IjoxNzg3MzI0Mjc4LCJleHAiOjE3ODczMjUxNzh9.urswb6UoiBGuQZjHNWljyG85MZrPquIQEu9ujUIx5d8"
const API_URL = "https://rent-car-pkl.linkbee.id/api/vehicles"

interface VehicleCardProps {
  vehicle: Vehicle
  onSuccess: () => void
}

export default function VehicleCard({ vehicle, onSuccess }: VehicleCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    const isConfirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus ${vehicle.name}?`
    )

    if (!isConfirmed) return

    try {
      setIsDeleting(true)
      await axios.delete(`${API_URL}/${vehicle.id}`, {
        headers: {
          Authorization: `Bearer ${ADMIN_TOKEN}`,
        },
      })

      onSuccess()
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "Gagal menghapus kendaraan"
      alert(errorMessage)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="relative rounded-xl bg-white p-5 shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">{vehicle.name}</h2>
          <p className="mt-1 text-slate-600">{vehicle.brand}</p>
        </div>

        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="rounded bg-red-100 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-200 disabled:opacity-50"
        >
          {isDeleting ? "..." : "Hapus"}
        </button>
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p>
          <span className="font-semibold">Plat:</span> {vehicle.plateNumber}
        </p>
        <p>
          <span className="font-semibold">Transmisi:</span>{" "}
          {vehicle.transmission}
        </p>
        <p>
          <span className="font-semibold">Kategori:</span>{" "}
          {vehicle.category?.name || "-"}
        </p>
      </div>

      <p
        className={`mt-4 font-semibold ${
          vehicle.isActive ? "text-green-600" : "text-red-600"
        }`}
      >
        {vehicle.isActive ? "Tersedia" : "Tidak tersedia"}
      </p>
    </div>
  )
}