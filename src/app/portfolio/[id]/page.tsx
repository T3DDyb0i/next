"use client";
import { usePortfolio } from "@/app/store/portfolio";

export default function PortfolioDetailPage({ params }: { params: { id: string } }) {
  const portfolio = usePortfolio((state) =>
    state.items.find((p) => p.id === params.id)
  );

  if (!portfolio) return (
    <div className="max-w-xl mx-auto mt-16 bg-red-50 border border-red-400 text-red-700 p-6 rounded shadow text-center">
      <h2 className="text-2xl font-bold mb-2">ไม่พบข้อมูล Portfolio</h2>
    </div>
  );

  return (
    <div className="max-w-xl mx-auto mt-10 bg-gradient-to-br from-green-100 via-white to-green-200 border-2 border-green-600 p-8 rounded-xl shadow-lg">
      <h1 className="text-3xl font-extrabold mb-6 text-green-700 text-center tracking-tight">
        Portfolio TCAS69
      </h1>
      <div className="flex flex-col items-center mb-8">
        {portfolio.imageUrl && (
          <img src={portfolio.imageUrl} alt="student" className="mb-4 rounded-full border-4 border-green-400 shadow w-40 h-40 object-cover" />
        )}
        <span className="text-2xl font-bold text-green-800">{portfolio.firstName} {portfolio.lastName}</span>
      </div>
      <div className="space-y-3 text-green-900 text-lg">
        <p><span className="font-semibold">ที่อยู่:</span> {portfolio.address}</p>
        <p><span className="font-semibold">โทร:</span> {portfolio.phone}</p>
        <p><span className="font-semibold">โรงเรียน:</span> {portfolio.school}</p>
        <p>
          <span className="font-semibold">GPA:</span>
          <span className="bg-green-200 px-3 py-1 rounded ml-2 font-bold">{portfolio.gpa}</span>
        </p>
        <p><span className="font-semibold">ความสามารถพิเศษ:</span> {portfolio.talent}</p>
        <p><span className="font-semibold">เหตุผลในการสมัคร:</span> {portfolio.reason}</p>
        <p><span className="font-semibold">สาขาที่เลือก:</span> {portfolio.major}</p>
        <p><span className="font-semibold">มหาวิทยาลัย:</span> {portfolio.university}</p>
      </div>
      <div className="mt-8">
  <b className="text-green-700 text-lg">กิจกรรม/รางวัล/ผลงาน:</b>
  <ul className="list-disc ml-8 mt-2 text-green-900">
    {portfolio.activities?.map((act, i) => (
      <li key={i} className="mb-1">{act}</li>
    ))}
  </ul>
  {portfolio.activityImages && portfolio.activityImages.length > 0 && (
    <div className="flex gap-3 flex-wrap mt-4">
      {portfolio.activityImages.map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt={`activity-${idx}`}
          className="rounded w-20 h-20 object-cover border-2 border-green-400 shadow"
        />
      ))}
    </div>
  )}
</div>
    </div>
  );
}