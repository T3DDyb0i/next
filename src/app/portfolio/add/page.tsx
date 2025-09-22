"use client";

import { useForm } from "react-hook-form";
import { usePortfolio } from "@/app/store/portfolio";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AddPortfolioPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const router = useRouter();
  const [preview, setPreview] = useState<string | null>(null);
  const [activityImages, setActivityImages] = useState<string[]>([]);

  // อัปโหลดรูปกิจกรรม (หลายรูป)
  const handleActivityImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const promises = Array.from(files).map(file => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      });
      Promise.all(promises).then(imgs => setActivityImages(imgs));
    }
  };

  // อัปโหลดรูปนักเรียน
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // บันทึกข้อมูล Portfolio
  const onSubmit = (data: any) => {
    const newPortfolio = {
      ...data,
      gpa: Number(data.gpa),
      activities: data.activities ? data.activities.split(",") : [],
      imageUrl: preview,
      activityImages, // array base64 images
    };
    usePortfolio.getState().add(newPortfolio);
    reset();
    setPreview(null);
    setActivityImages([]);
    router.push("/portfolio");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 flex items-center justify-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-lg mx-auto p-8 flex flex-col gap-6 bg-white rounded-2xl shadow-2xl border border-green-300"
      >
        <h1 className="text-3xl font-extrabold text-green-700 text-center mb-2 tracking-tight">
          สมัคร Portfolio TCAS69
        </h1>
        <p className="text-center text-green-600 mb-4">กรอกข้อมูลให้ครบถ้วนเพื่อสมัครเข้ามหาวิทยาลัย</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-green-700 font-semibold mb-1">ชื่อ *</label>
            <input
              {...register("firstName", { required: "กรุณากรอกชื่อ" })}
              placeholder="ชื่อ"
              className={`border p-2 rounded w-full focus:outline-green-600 ${errors.firstName && "border-red-400"}`}
            />
            {errors.firstName && <span className="text-red-500 text-sm"></span>}
          </div>
          <div>
            <label className="block text-green-700 font-semibold mb-1">นามสกุล *</label>
            <input
              {...register("lastName", { required: "กรุณากรอกนามสกุล" })}
              placeholder="นามสกุล"
              className={`border p-2 rounded w-full focus:outline-green-600 ${errors.lastName && "border-red-400"}`}
            />
            {errors.lastName && <span className="text-red-500 text-sm"></span>}
          </div>
        </div>

        <div>
          <label className="block text-green-700 font-semibold mb-1">ที่อยู่ *</label>
          <input
            {...register("address", { required: "กรุณากรอกที่อยู่" })}
            placeholder="ที่อยู่"
            className={`border p-2 rounded w-full focus:outline-green-600 ${errors.address && "border-red-400"}`}
          />
          {errors.address && <span className="text-red-500 text-sm"></span>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-green-700 font-semibold mb-1">หมายเลขโทรศัพท์ *</label>
            <input
              {...register("phone", { required: "กรุณากรอกเบอร์โทรศัพท์" })}
              placeholder="หมายเลขโทรศัพท์"
              className={`border p-2 rounded w-full focus:outline-green-600 ${errors.phone && "border-red-400"}`}
            />
            {errors.phone && <span className="text-red-500 text-sm"></span>}
          </div>
          <div>
            <label className="block text-green-700 font-semibold mb-1">โรงเรียน *</label>
            <input
              {...register("school", { required: "กรุณากรอกโรงเรียน" })}
              placeholder="โรงเรียน"
              className={`border p-2 rounded w-full focus:outline-green-600 ${errors.school && "border-red-400"}`}
            />
            {errors.school && <span className="text-red-500 text-sm"></span>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-green-700 font-semibold mb-1">GPA *</label>
            <input
              {...register("gpa", {
                required: "กรุณากรอก GPA",
                min: { value: 0, message: "GPA ต้องมากกว่า 0" },
                max: { value: 4, message: "GPA ต้องไม่เกิน 4" },
              })}
              placeholder="GPA"
              type="number"
              step="0.01"
              className={`border p-2 rounded w-full focus:outline-green-600 ${errors.gpa && "border-red-400"}`}
            />
            {errors.gpa && <span className="text-red-500 text-sm"></span>}
          </div>
          <div>
            <label className="block text-green-700 font-semibold mb-1">ความสามารถพิเศษ</label>
            <input
              {...register("talent")}
              placeholder="ความสามารถพิเศษ"
              className="border p-2 rounded w-full focus:outline-green-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-green-700 font-semibold mb-1">เหตุผลในการสมัครเข้าเรียน</label>
          <input
            {...register("reason")}
            placeholder="เหตุผลในการสมัครเข้าเรียน"
            className="border p-2 rounded w-full focus:outline-green-600"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-green-700 font-semibold mb-1">สาขาที่เลือก *</label>
            <input
              {...register("major", { required: "กรุณากรอกสาขาที่เลือก" })}
              placeholder="สาขาที่เลือก"
              className={`border p-2 rounded w-full focus:outline-green-600 ${errors.major && "border-red-400"}`}
            />
            {errors.major && <span className="text-red-500 text-sm"></span>}
          </div>
          <div>
            <label className="block text-green-700 font-semibold mb-1">มหาวิทยาลัย *</label>
            <input
              {...register("university", { required: "กรุณากรอกมหาวิทยาลัย" })}
              placeholder="มหาวิทยาลัย"
              className={`border p-2 rounded w-full focus:outline-green-600 ${errors.university && "border-red-400"}`}
            />
            {errors.university && <span className="text-red-500 text-sm"></span>}
          </div>
        </div>

        <div>
          <label className="block text-green-700 font-semibold mb-1">อัปโหลดรูปภาพนักเรียน</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="border p-2 rounded w-full focus:outline-green-600"
          />
          {preview && (
            <img src={preview} alt="preview" className="mt-2 rounded-full w-24 h-24 object-cover border-2 border-green-400 shadow" />
          )}
        </div>

        <div>
          <label className="block text-green-700 font-semibold mb-1">
            กิจกรรม/รางวัล/ผลงาน (คั่นด้วย ,)
          </label>
          <input
            {...register("activities")}
            placeholder="กิจกรรม, รางวัล, ผลงาน"
            className="border p-2 rounded w-full focus:outline-green-600"
          />
          <label className="block text-green-700 font-semibold mt-3 mb-1">
            อัปโหลดรูปกิจกรรม/รางวัล/ผลงาน (สามารถเลือกได้หลายรูป)
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleActivityImagesChange}
            className="border p-2 rounded w-full focus:outline-green-600"
          />
          <div className="flex gap-2 mt-2 flex-wrap">
            {activityImages.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`activity-${idx}`}
                className="rounded w-16 h-16 object-cover border-2 border-green-400 shadow"
              />
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-bold p-3 rounded-xl transition text-lg shadow"
        >
          บันทึกข้อมูล
        </button>
      </form>
    </div>
  );
}