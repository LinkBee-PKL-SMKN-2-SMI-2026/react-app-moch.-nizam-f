import { useEffect, useState } from "react"
import VehicleCard from "./components/VehicleCard"
import VehicleForm from "./components/VehicleForm" // <-- Jangan lupa diimport
import type { Vehicle } from "./types/vehicle"

const API_URL = "https://rent-car-pkl.linkbee.id/api/vehicles"

export default function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    // ... KODE FETCH LU SAMA PERSIS KAYA SEBELUMNYA ...
    const fetchVehicles = async () => {
      try {
        setIsLoading(true)
        setError("")
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error("Gagal mengambil data kendaraan")
        const result = await response.json()
        setVehicles(result.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Terjadi kesalahan saat mengambil data")
      } finally {
        setIsLoading(false)
      }
    }
    fetchVehicles()
  }, []) // 💡 TANTANGAN: Coba hapus array kosong ini buat liat network nge-hang!

  // Handler buat nambahin data dari form ke posisi paling depan (index 0)
  const handleAddVehicle = (newVehicle: Vehicle) => {
    setVehicles([newVehicle, ...vehicles])
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="mb-8 text-4xl font-bold text-slate-800">
        Rent Car Admin
      </h1>

      {/* Gunakan Grid buat misahin Layout Kiri (Form) dan Kanan (List) */}
      <div className="grid gap-8 lg:grid-cols-3">
        
        {/* Kolom Kiri: Form Tambah (Mengambil 1 kolom) */}
        <div className="lg:col-span-1">
          <VehicleForm onAddVehicle={handleAddVehicle} />
        </div>

        {/* Kolom Kanan: List Data API (Mengambil 2 kolom) */}
        <div className="lg:col-span-2">
          {isLoading && (
            <p className="text-slate-600">Memuat data kendaraan...</p>
          )}

          {error && (
            <p className="rounded-lg bg-red-100 p-4 text-red-600">{error}</p>
          )}

          {!isLoading && !error && (
            <>
              <p className="mb-6 text-slate-600 font-medium">
                Total kendaraan: {vehicles.length}
              </p>

              <div className="grid gap-6 md:grid-cols-2">
                {vehicles.map((vehicle) => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  )
}