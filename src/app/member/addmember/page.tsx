"use client";
import { useMembers } from "@/app/store/member";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

export default function AddMemberPage() {
    const { register, handleSubmit, reset } = useForm();
    const router = useRouter();

    const onSubmit = (data: any) => {
        // แปลงข้อมูลเป็นตัวเลข
        const newMember = {
            ...data,
            heightCm: Number(data.heightCm),
            age: Number(data.age),
        };
        useMembers.getState().addMember(newMember);
        reset();
        router.push("/member"); // redirect ไปหน้ารายชื่อสมาชิก
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2 max-w-md mx-auto mt-8">
            <input {...register("nameTH")} placeholder="ชื่อภาษาไทย" className="border p-2 rounded" />
            <input {...register("nameEN")} placeholder="ชื่อภาษาอังกฤษ" className="border p-2 rounded" />
            <input {...register("heightCm")} placeholder="ส่วนสูง (เซนติเมตร)" type="number" className="border p-2 rounded" />
            <input {...register("age")} placeholder="อายุ (ปี)" type="number" className="border p-2 rounded" />
            <button type="submit" className="bg-green-500 text-white p-2 rounded">เพิ่มสมาชิก</button>
        </form>
    );
}