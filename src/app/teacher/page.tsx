"use client";
import { useStudentStore } from "@/store/studentStore";
import Link from "next/link";
import { useState } from "react";

export default function TeacherPage() {
  const { students } = useStudentStore();
  const [sortAsc, setSortAsc] = useState(true);

  const sorted = [...students].sort((a, b) =>
    sortAsc ? a.gpa - b.gpa : b.gpa - a.gpa
  );

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">รายชื่อนักเรียน</h2>
      <button
        onClick={() => setSortAsc(!sortAsc)}
        className="mb-4 px-3 py-1 border rounded"
      >
        เรียง GPA {sortAsc ? "↑" : "↓"}
      </button>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">ชื่อ</th>
            <th className="border p-2">โรงเรียน</th>
            <th className="border p-2">GPA</th>
            <th className="border p-2">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((s) => (
            <tr key={s.id} className="text-center">
              <td className="border p-2">{s.firstName} {s.lastName}</td>
              <td className="border p-2">{s.school}</td>
              <td className="border p-2">{s.gpa}</td>
              <td className="border p-2">
                <Link href={`/student/${s.id}`} className="text-blue-600 underline">
                  ดูเพิ่มเติม
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
