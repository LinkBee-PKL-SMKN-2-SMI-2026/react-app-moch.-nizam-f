import { useQuery } from "@tanstack/react-query"
import api from "../services/api"
import VehicleCard from "../components/VehicleCard"
import type { Vehicle } from "../types/vehicle"

const fetchVehicles = async (): Promise<Vehicle[]> => {
  const response = await api.get("/vehicles")
  return response.data.data
}

export default function VehicleList() {
  const { data: vehicles, isLoading, isError, error } = useQuery({
    queryKey: ["vehicles"],
    queryFn: fetchVehicles,
  })

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-slate-800">
        Katalog Kendaraan
      </h1>

      {isLoading && (
        <p className="text-slate-600">Memuat data kendaraan...</p>
      )}

      {isError && (
        <p className="rounded-lg bg-red-100 p-4 text-red-600">
          {(error as any)?.response?.data?.message || "Gagal memuat data"}
        </p>
      )}

      {vehicles && (
        <>
          <p className="mb-6 font-medium text-slate-600">
            Total kendaraan: {vehicles.length}
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}