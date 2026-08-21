import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "../services/api"
import type { Vehicle } from "../types/vehicle"

interface VehicleCardProps {
  vehicle: Vehicle
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const queryClient = useQueryClient()

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/vehicles/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vehicles"] })
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || "Gagal menghapus kendaraan")
    },
  })

  const handleDelete = () => {
    const isConfirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus ${vehicle.name}?`
    )
    if (isConfirmed) {
      deleteMutation.mutate(vehicle.id)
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
          disabled={deleteMutation.isPending}
          className="rounded bg-red-100 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-200 disabled:opacity-50"
        >
          {deleteMutation.isPending ? "..." : "Hapus"}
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