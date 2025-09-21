"use client";

import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuid } from "uuid";
import { useState } from "react";
import { useStudentStore } from "@/store/studentStore";

// 🎯 Schema ตรวจสอบข้อมูล
const schema = z.object({
  firstName: z.string().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().min(1, "กรุณากรอกนามสกุล"),
  address: z.string().min(5, "กรุณากรอกที่อยู่"),
  phone: z.string().regex(/^0\d{9}$/, "เบอร์โทรไม่ถูกต้อง"),
  school: z.string().min(1, "กรุณากรอกโรงเรียน"),
  gpa: z.preprocess((val) => Number(val), z.number().min(0).max(4)),
  talent: z.string().optional(),
  reason: z.string().min(5, "กรุณากรอกเหตุผล"),
  faculty: z.string().min(1, "กรุณาเลือกสาขา"),
  university: z.string().min(1, "กรุณาเลือกมหาวิทยาลัย"),
});

type FormData = z.infer<typeof schema>;

export default function AddPortfolioPage() {
  const { addStudent } = useStudentStore();
  const [preview, setPreview] = useState<string | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      address: "",
      phone: "",
      school: "",
      gpa: 0,
      talent: "",
      reason: "",
      faculty: "",
      university: "",
    },
  });

  const onSubmit: SubmitHandler<FormData> = (data) => {
    addStudent({
      id: uuid(),
      ...data,
      talent: data.talent ?? "",
      image: preview ?? undefined,
    });
    alert("เพิ่ม Portfolio สำเร็จ!");
    setPreview(null);
    reset();
  };
  
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 max-w-xl w-full shadow rounded space-y-3"
      >
        <h1 className="text-2xl font-bold mb-4">ฟอร์ม Portfolio (TCAS69)</h1>

        <input placeholder="ชื่อ" {...register("firstName")} className="border p-2 w-full" />
        {errors.firstName && <p className="text-red-500">{errors.firstName.message}</p>}

        <input placeholder="นามสกุล" {...register("lastName")} className="border p-2 w-full" />
        {errors.lastName && <p className="text-red-500">{errors.lastName.message}</p>}

        <input placeholder="ที่อยู่" {...register("address")} className="border p-2 w-full" />
        {errors.address && <p className="text-red-500">{errors.address.message}</p>}

        <input placeholder="เบอร์โทร" {...register("phone")} className="border p-2 w-full" />
        {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}

        <input placeholder="โรงเรียน" {...register("school")} className="border p-2 w-full" />
        {errors.school && <p className="text-red-500">{errors.school.message}</p>}

        <input type="number" step="0.01" placeholder="GPA" {...register("gpa")} className="border p-2 w-full" />
        {errors.gpa && <p className="text-red-500">{errors.gpa.message}</p>}

        <input placeholder="ความสามารถพิเศษ" {...register("talent")} className="border p-2 w-full" />

        <textarea placeholder="เหตุผลในการสมัคร" {...register("reason")} className="border p-2 w-full" />
        {errors.reason && <p className="text-red-500">{errors.reason.message}</p>}

        <input placeholder="สาขาที่เลือก" {...register("faculty")} className="border p-2 w-full" />
        {errors.faculty && <p className="text-red-500">{errors.faculty.message}</p>}

        <input placeholder="มหาวิทยาลัย" {...register("university")} className="border p-2 w-full" />
        {errors.university && <p className="text-red-500">{errors.university.message}</p>}

        {/* Upload รูปภาพ */}
        <input
          type="file"
          accept="image/*"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = () => setPreview(reader.result as string);
              reader.readAsDataURL(file);
            }
          }}
        />
        {preview && <img src={preview} alt="preview" className="w-32 h-32 object-cover mt-2" />}

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700"
        >
          บันทึก Portfolio
        </button>
      </form>
    </main>
  );
}
