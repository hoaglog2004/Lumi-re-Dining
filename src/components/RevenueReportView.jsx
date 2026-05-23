/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  BarChart2,
  TrendingUp,
  DollarSign,
  Users,
  ShoppingBag,
  Percent,
  FileSpreadsheet,
  ArrowUpRight,
} from "lucide-react";

export default function RevenueReportView({ stats }) {
  const [selectedRange, setSelectedRange] = useState("7days");
  // Weekly revenue mock dataset (Mon - Sun) for our premium SVG chart
  const weeklyData = [
    { day: "Thứ 2", label: "Hai", val: 18500000 },
    { day: "Thứ 3", label: "Ba", val: 22000210 },
    { day: "Thứ 4", label: "Tư", val: 28400000 },
    { day: "Thứ 5", label: "Năm", val: 25100000 },
    { day: "Thứ 6", label: "Sáu", val: 38900000 },
    { day: "Thứ 7", label: "Bảy", val: 48500000 },
    { day: "Chủ Nhật", label: "CN", val: 56200000 },
  ];

  const totalWeeklyRevenue = weeklyData.reduce((acc, d) => acc + d.val, 0);
  const averageDailyRevenue = totalWeeklyRevenue / weeklyData.length;
  const maxVal = Math.max(...weeklyData.map((d) => d.val));

  // Customer guest count data for secondary area chart
  const guestData = [
    { label: "T2", val: 42 },
    { label: "T3", val: 68 },
    { label: "T4", val: 102 },
    { label: "T5", val: 89 },
    { label: "T6", val: 140 },
    { label: "T7", val: 185 },
    { label: "CN", val: 210 },
  ];
  const maxGuest = Math.max(...guestData.map((d) => d.val));

  const triggerCsvMock = () => {
    alert(
      "Bộ trích xuất báo cáo đang tạo file... Đã xuất file báo cáo tài chính Lumiere_Financial_Sheet_Oct2023.csv vào mục Lưu trữ.",
    );
  };

  return (
    <div className="space-y-6">
      {/* Header and date range selector toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#c4c7c8]/10 pb-4 bg-white p-4 rounded-xl shadow-2xs">
        <div className="space-y-0.5">
          <h2 className="font-serif text-lg font-semibold text-[#1a1c1b] flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-[#735c00]" />
            Báo Cáo Sức Khỏe Doanh Nghiệp (Revenue Cockpit)
          </h2>
          <p className="text-xs text-[#444748]">
            Quản trị dòng tài chính, lợi nhuận gộp và mật độ khách của chuỗi ẩm
            thực Lumière
          </p>
        </div>

        <div className="flex gap-2 text-xs font-semibold">
          <button
            onClick={triggerCsvMock}
            className="px-3 h-10 border border-[#c4c7c8]/30 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer flex items-center gap-1 text-slate-700"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> Xuất Sheet
            CSV
          </button>

          <select
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
            className="h-10 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-[#1a1c1b] focus:ring-0 input-gold-focus cursor-pointer"
          >
            <option value="today">Hôm nay (23/10/2026)</option>
            <option value="7days">7 ngày qua (Tháng 10/2026)</option>
            <option value="month">Tháng này (Toàn bộ Tháng 10)</option>
          </select>
        </div>
      </div>

      {/* KPI Stats widgets grids layout */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* REVENUE KPI */}
        <div className="bg-white rounded-xl border border-[#c4c7c8]/20 p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-1">
            <span className="text-[10.5px] uppercase tracking-wider text-slate-500 font-bold block">
              Doanh Thu Tuần
            </span>
            <div className="text-2xl font-sans font-bold text-slate-900 font-mono">
              {totalWeeklyRevenue.toLocaleString("vi-VN")}đ
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-3 text-xs text-emerald-600 font-medium">
            <ArrowUpRight className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>+14.2% so với Tuần 1</span>
          </div>
          <DollarSign className="absolute top-4 right-4 w-5 h-5 text-slate-300 stroke-[1.5]" />
        </div>

        {/* CUSTOMERS COUNTER */}
        <div className="bg-white rounded-xl border border-[#c4c7c8]/20 p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-1">
            <span className="text-[10.5px] uppercase tracking-wider text-slate-500 font-bold block">
              Tổng Thượng Khách
            </span>
            <div className="text-2xl font-sans font-bold text-slate-900 font-mono">
              {guestData.reduce((acc, d) => acc + d.val, 0)} lượt khách
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-3 text-xs text-emerald-600 font-medium font-sans">
            <ArrowUpRight className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>+8.6% tỷ lệ luân chuyển</span>
          </div>
          <Users className="absolute top-4 right-4 w-5 h-5 text-slate-300 stroke-[1.5]" />
        </div>

        {/* COMPLETED INVOICES TRANSACTIONS */}
        <div className="bg-white rounded-xl border border-[#c4c7c8]/20 p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-1">
            <span className="text-[10.5px] uppercase tracking-wider text-slate-500 font-bold block">
              Hóa Đơn Hoàn Tất
            </span>
            <div className="text-2xl font-sans font-bold text-slate-900 font-mono">
              184 giao dịch
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-3 text-xs text-slate-500 font-medium">
            <TrendingUp className="w-4 h-4 text-[#735c00] shrink-0" />
            <span>100% Khách hài lòng</span>
          </div>
          <ShoppingBag className="absolute top-4 right-4 w-5 h-5 text-slate-300 stroke-[1.5]" />
        </div>

        {/* NET MARGIN GIANTS */}
        <div className="bg-white rounded-xl border border-[#c4c7c8]/20 p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-1">
            <span className="text-[10.5px] uppercase tracking-wider text-slate-500 font-bold block">
              Lợi Nhuận Ròng (Gộp)
            </span>
            <div className="text-2xl font-sans font-bold text-slate-900 font-mono">
              {(totalWeeklyRevenue * 0.485).toLocaleString("vi-VN")}đ
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-3 text-xs text-[#735c00] font-bold">
            <Percent className="w-4 h-4 text-yellow-600 shrink-0 font-bold" />
            <span>Hiệu suất biên: 48.5%</span>
          </div>
          <Percent className="absolute top-4 right-4 w-4 h-4 text-slate-300" />
        </div>
      </div>

      {/* Graphs list: Pure SVG custom widgets of extreme high-precision rendering */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* GRAPH 1: DAILY REVENUE SVG STACK */}
        <div className="bg-white rounded-xl border border-[#c4c7c8]/20 p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-serif text-sm font-semibold text-slate-800">
              Biểu đồ doanh thu ngày theo tuần (Revenue Flow)
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">
              Trung bình:{" "}
              {averageDailyRevenue.toLocaleString("vi-VN", {
                maximumFractionDigits: 0,
              })}
              đ/ngày
            </span>
          </div>

          {/* SVG Rendering bar chart */}
          <div className="relative pt-2 h-64 w-full flex items-end">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-40 text-[10px] font-mono text-slate-400">
              <div>{maxVal.toLocaleString("vi-VN")}đ</div>
              <div className="border-t border-dashed border-slate-100" />
              <div>{(maxVal / 2).toLocaleString("vi-VN")}đ</div>
              <div className="border-t border-dashed border-slate-100" />
              <div>0đ</div>
            </div>

            <div className="relative z-10 w-full h-[85%] flex items-end justify-around">
              {weeklyData.map((d, index) => {
                const heightPercentage = `${(d.val / maxVal) * 90}%`;
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center group w-10"
                  >
                    {/* Tooltip on hover */}
                    <div className="absolute mb-16 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-900 text-white rounded text-[10px] px-2 py-1 font-mono pointer-events-none shadow-md z-20">
                      {d.val.toLocaleString("vi-VN")}đ
                    </div>

                    {/* Bar Pillar */}
                    <div
                      style={{ height: heightPercentage }}
                      className="w-8 bg-[#735c00] hover:bg-[#574500] rounded-t-sm transition-all duration-300 group-hover:shadow-[0_0_12px_rgba(115,92,0,0.3)] shadow-2xs relative overflow-hidden"
                    />

                    {/* Label */}
                    <span className="text-[10.5px] font-mono text-slate-500 mt-2 font-medium">
                      {d.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* GRAPH 2: GUESTS COUNT PATHWAY AREA */}
        <div className="bg-white rounded-xl border border-[#c4c7c8]/20 p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-serif text-sm font-semibold text-slate-800">
              Mật độ khách ăn uống theo ngày (Guest Area Trend)
            </h3>
            <span className="text-[11px] text-[#735c00] font-bold font-mono">
              Đỉnh: 210 Thượng khách
            </span>
          </div>

          {/* SVG Polyline with shaded path area representing client curves */}
          <div className="relative pt-2 h-64 w-full">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-40 text-[10px] font-mono text-slate-400">
              <div>{maxGuest} khách</div>
              <div className="border-t border-dashed border-slate-150" />
              <div>{maxGuest / 2} khách</div>
              <div className="border-t border-dashed border-slate-150" />
              <div>0</div>
            </div>

            {/* Render responsive SVG line graph coords */}
            <div className="absolute inset-x-0 bottom-0 top-[15%]">
              <svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="gradient-area"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#735c00" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#735c00" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Curve area */}
                <path
                  d="M 5 100 L 5 80 L 20 68 L 35 52 L 50 58 L 65 33 L 80 12 L 95 3 L 95 100 Z"
                  fill="url(#gradient-area)"
                />

                {/* Curve border stroke line */}
                <path
                  d="M 5 80 L 20 68 L 35 52 L 50 58 L 65 33 L 80 12 L 95 3"
                  fill="none"
                  stroke="#735c00"
                  strokeWidth="2"
                />
              </svg>

              {/* Day Labels positioned exactly under coordinates */}
              <div className="absolute bottom-[-24px] left-0 right-0 flex justify-between px-2 font-mono text-[10.5px] text-slate-500">
                {guestData.map((d, index) => (
                  <span key={index}>{d.label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent business payouts sheet */}
      <div className="bg-white rounded-xl border border-[#c4c7c8]/20 p-6 space-y-4">
        <h3 className="font-serif text-sm font-semibold text-slate-800">
          Hoạt động tài chính tháng gần đây (Historical Daily Stats)
        </h3>
        <div className="overflow-x-auto rounded-lg border border-slate-200/60 shadow-xs">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-[#1a1c1b] text-white">
              <tr className="text-[10px] uppercase font-bold tracking-wider font-mono">
                <th className="p-3">Chu kỳ ngày</th>
                <th className="p-3">Đơn hàng thành công</th>
                <th className="p-3">Số lượng thực khách</th>
                <th className="p-3">Doanh thu thanh toán</th>
                <th className="p-3 text-right">Lợi nhuận dự thu (Gộp)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
              {stats.map((s, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="p-3 font-medium text-slate-900 font-mono">
                    {s.date}
                  </td>
                  <td className="p-3 font-mono">{s.ordersCount} đơn hàng</td>
                  <td className="p-3 font-mono">{s.guestsCount} lượt người</td>
                  <td className="p-3 font-mono font-bold text-slate-900">
                    {s.revenue.toLocaleString("vi-VN")}đ
                  </td>
                  <td className="p-3 text-right font-mono font-bold text-[#735c00]">
                    {s.profit.toLocaleString("vi-VN")}đ
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
