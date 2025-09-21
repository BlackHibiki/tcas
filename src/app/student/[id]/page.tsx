"use client";
import { useParams } from "next/navigation";
import { useStudentStore } from "@/store/studentStore";

export default function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { students } = useStudentStore();
  const student = students.find((s) => s.id === id);

  if (!student) return <p className="p-6">ไม่พบข้อมูล</p>;

  return (
    <div className="p-6 space-y-3">
      {student.image && <img src={student.image} alt="profile" className="w-40 h-40 object-cover" />}
      <h2 className="text-2xl font-bold">{student.firstName} {student.lastName}</h2>
      <p>โรงเรียน: {student.school}</p>
      <p>GPA: {student.gpa}</p>
      <p>สาขา: {student.faculty}</p>
      <p>มหาวิทยาลัย: {student.university}</p>
      <p>เหตุผล: {student.reason}</p>
      {student.talent && <p>ความสามารถพิเศษ: {student.talent}</p>}
    </div>
  );
}
