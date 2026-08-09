    import { useForm, type SubmitHandler } from "react-hook-form"
    import type { Employee } from "../types/employee"

    interface EmployeeFormInputs {
    name: string
    role: string
    department: string
    }

    interface EmployeeFormProps {
    onAddEmployee: (newEmployee: Employee) => void
    }

    export default function EmployeeForm({
    onAddEmployee,
    }: EmployeeFormProps) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<EmployeeFormInputs>()

    const onSubmit: SubmitHandler<EmployeeFormInputs> = (data) => {
        const newEmployee: Employee = {
        id: Date.now(),
        name: data.name,
        role: data.role,
        department: data.department,
        isActive: true,
        }

        onAddEmployee(newEmployee)

        reset()
    }

    return (
        <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-xl bg-white p-6 shadow-md"
        >
        <h2 className="mb-5 text-2xl font-bold text-slate-800">
            Tambah Pegawai
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
            <div>
            <label className="mb-1 block font-medium">
                Nama
            </label>

            <input
                {...register("name", {
                required: "Nama wajib diisi",
                })}
                className="w-full rounded-lg border p-3"
                placeholder="Masukkan nama"
            />

            {errors.name && (
                <p className="mt-1 text-sm text-red-500">
                {errors.name.message}
                </p>
            )}
            </div>

            <div>
            <label className="mb-1 block font-medium">
                Role
            </label>

            <input
                {...register("role", {
                required: "Role wajib diisi",
                })}
                className="w-full rounded-lg border p-3"
                placeholder="Contoh: Frontend Developer"
            />

            {errors.role && (
                <p className="mt-1 text-sm text-red-500">
                {errors.role.message}
                </p>
            )}
            </div>

            <div>
            <label className="mb-1 block font-medium">
                Department
            </label>

            <input
                {...register("department", {
                required: "Department wajib diisi",
                })}
                className="w-full rounded-lg border p-3"
                placeholder="Contoh: IT"
            />

            {errors.department && (
                <p className="mt-1 text-sm text-red-500">
                {errors.department.message}
                </p>
            )}
            </div>
        </div>

        <button
            type="submit"
            className="mt-5 rounded-lg bg-blue-500 px-5 py-3 font-semibold text-white hover:bg-blue-600"
        >
            Simpan Data
        </button>
        </form>
    )
    }