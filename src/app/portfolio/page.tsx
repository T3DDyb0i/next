"use client";
import { usePortfolio } from "@/app/store/portfolio";
import Link from "next/link";
import { useState } from "react";

export default function PortfolioListPage() {
  const portfolios = usePortfolio((state) => state.items);
  const [sortAsc, setSortAsc] = useState(true);

  // เรียงตาม GPA
  const sorted = [...portfolios].sort((a, b) =>
    sortAsc ? a.gpa - b.gpa : b.gpa - a.gpa
  );

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="text-3xl font-extrabold text-green-700 mb-6 text-center">
        รายชื่อ Portfolio TCAS69
      </h1>
      <button
        className="mb-4 px-4 py-2 bg-green-200 text-green-800 font-semibold rounded hover:bg-green-300 transition"
        onClick={() => setSortAsc((v) => !v)}
      >
        เรียง GPA {sortAsc ? "น้อย→มาก" : "มาก→น้อย"}
      </button>
      <div className="overflow-x-auto">
        <table className="w-full border-2 border-green-600 rounded-xl shadow-lg bg-green-50">
          <thead>
            <tr className="bg-green-100 text-green-800">
              <th className="border p-3 font-bold">ชื่อ</th>
              <th className="border p-3 font-bold">นามสกุล</th>
              <th className="border p-3 font-bold">GPA</th>
              <th className="border p-3 font-bold">ดูรายละเอียด</th>
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center p-6 text-green-700">
                  ยังไม่มีข้อมูล Portfolio
                </td>
              </tr>
            ) : (
              sorted.map((p) => (
                <tr key={p.id} className="hover:bg-green-300 transition">
                  <td className="border p-2">{p.firstName}</td>
                  <td className="border p-2">{p.lastName}</td>
                  <td className="border p-2">
                    <span className="bg-green-300 px-2 py-1 rounded font-semibold">{p.gpa}</span>
                  </td>
                  <td className="border p-2 text-center">
                    <Link
                      href={`/portfolio/${p.id}`}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition font-semibold"
                    >
                      ดูรายละเอียด
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}