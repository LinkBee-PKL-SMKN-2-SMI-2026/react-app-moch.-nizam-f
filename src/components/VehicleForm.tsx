import { useForm } from "react-hook-form"
import type { Vehicle } from "../types/vehicle"

interface VehicleFormProps {
  onAddVehicle: (vehicle: Vehicle) => void
}

interface FormInputs {
  name: string
  brand: string
  plateNumber: string
  transmission: "MANUAL" | "AUTOMATIC"
  categoryName: string
}

export default function VehicleForm({ onAddVehicle }: VehicleFormProps) {
  const { register, handleSubmit, reset } = useForm<FormInputs>()

  const onSubmit = (data: FormInputs) => {
    // Bikin object baru yang strukturnya PERSIS sama type Vehicle lu
    const newVehicle: Vehicle = {
      id: crypto.randomUUID(),
      name: data.name,
      brand: data.brand,
      plateNumber: data.plateNumber,
      transmission: data.transmission,
      categoryId: crypto.randomUUID(), // Dummy ID buat relasi
      model: null,
      year: null,
      fuelType: null,
      seatingCapacity: null,
      imageUrl: null,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      category: {
        id: crypto.randomUUID(),
        name: data.categoryName,
      },
      rates: [],
    }

    onAddVehicle(newVehicle)
    reset() // Kosongin form setelah submit
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-bold text-slate-800">
        Tambah Kendaraan
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Nama Kendaraan</label>
          <input
            {...register("name", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            placeholder="Misal: Civic"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Merek</label>
          <input
            {...register("brand", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            placeholder="Misal: Honda"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Nomor Plat</label>
          <input
            {...register("plateNumber", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            placeholder="Misal: B 1234 ABC"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Transmisi</label>
          <select
            {...register("transmission", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          >
            <option value="">Pilih Transmisi...</option>
            <option value="MANUAL">MANUAL</option>
            <option value="AUTOMATIC">AUTOMATIC</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Kategori</label>
          <input
            {...register("categoryName", { required: true })}
            className="w-full rounded-lg border border-slate-300 p-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            placeholder="Misal: Sedan, SUV"
          />
        </div>

        <button
          type="submit"
          className="mt-2 rounded-lg bg-blue-600 py-2.5 font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Simpan Kendaraan Sementara
        </button>
      </form>
    </div>
  )
}