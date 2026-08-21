import { useEffect, useState } from "react"
import axios from "axios"
import VehicleCard from "../components/VehicleCard"
import type { Vehicle } from "../types/vehicle"

const API_URL = "https://rent-car-pkl.linkbee.id/api/vehicles"

export default function VehicleList() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  const fetchVehicles = async () => {
    try {
      setIsLoading(true)
      setError("")
      const response = await axios.get(API_URL)
      setVehicles(response.data.data)
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Terjadi kesalahan saat mengambil data"
      )
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchVehicles()
  }, [])

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-slate-800">
        Katalog Kendaraan
      </h1>

      {isLoading && (
        <p className="text-slate-600">Memuat data kendaraan...</p>
      )}

      {error && (
        <p className="rounded-lg bg-red-100 p-4 text-red-600">{error}</p>
      )}

      {!isLoading && !error && (
        <>
          <p className="mb-6 font-medium text-slate-600">
            Total kendaraan: {vehicles.length}
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onSuccess={fetchVehicles}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}