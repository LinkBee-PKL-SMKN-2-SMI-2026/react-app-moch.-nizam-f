export interface VehicleRate {
  id: string
  vehicleId: string
  durationType: string
  withDriver: boolean
  price: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface VehicleCategory {
  id: string
  name: string
}

export interface Vehicle {
  id: string
  name: string
  brand: string
  model: string | null
  year: number | null
  plateNumber: string
  categoryId: string
  transmission: "MANUAL" | "AUTOMATIC"
  fuelType: string | null
  seatingCapacity: number | null
  imageUrl: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
  category: VehicleCategory
  rates: VehicleRate[]
}