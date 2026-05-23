/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Users, User, ArrowRight, Sparkles, ChefHat } from "lucide-react";

export default function WelcomeGuestView({
  tables,
  setTables,
  onCheckInSuccess,
}) {
  const [selectedTableNumber, setSelectedTableNumber] = useState("02"); // Recommend empty tables first
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState(2);
  const [successMsg, setSuccessMsg] = useState("");

  const emptyTables = tables.filter((t) => t.status === "empty");

  const handleGuestCheckIn = (e) => {
    e.preventDefault();
    const finalName = guestName.trim() || "Quý khách";

    // Find table and set stats
    setTables((prev) =>
      prev.map((t) => {
        if (t.number === selectedTableNumber) {
          return {
            ...t,
            status: "waiting", // Transitions table state to waiting for service!
            guestCount: guestCount,
            checkInTime: new Date().toLocaleTimeString("vi-VN", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            waiterName: "Lâm Đình Tiệp tân",
            orders: [], // Reset clean
          };
        }
        return t;
      }),
    );

    setSuccessMsg(
      `Chào mừng ${finalName}! Quý khách đã đặt bàn số ${selectedTableNumber} thành công. Nhân viên sẽ hỗ trợ phục vụ ngay.`,
    );
    setTimeout(() => {
      onCheckInSuccess(selectedTableNumber);
      setSuccessMsg("");
      setGuestName("");
    }, 2000);
  };

  return (
    <div className="relative min-h-[75vh] flex items-center justify-center py-10 px-4">
      {/* Luxury Immersive Background Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center filter brightness-[0.25] saturate-50 blur-[2px] transition-all duration-700 rounded-2xl overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1000')",
        }}
      />

      {/* Glassmorphic centering Card */}
      <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_32px_64px_rgba(0,0,0,0.3)] border border-white/20 p-8 md:p-10 space-y-7 text-[#1a1c1b]">
        {/* Fine gold stars or crown visual decoration */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-12 h-12 bg-[#735c00]/10 rounded-full flex items-center justify-center text-[#735c00]">
            <ChefHat className="w-6 h-6 stroke-[1.5]" />
          </div>
          <p className="text-[10px] uppercase font-mono tracking-[0.35em] text-[#735c00] font-bold">
            Lumière Dining
          </p>
          <h2 className="font-serif text-2xl font-bold italic text-slate-900 tracking-wide">
            Chào Mừng Quý Khách
          </h2>
          <div className="text-[11px] text-[#444748] tracking-widest uppercase">
            Thực Đơn Điện Tử &amp; Đặt Bàn
          </div>
        </div>

        {successMsg ? (
          <div className="p-6 bg-[#735c00]/5 border border-[#735c00]/20 rounded-xl text-center space-y-3 animate-fade-in">
            <div className="w-10 h-10 bg-[#735c00] text-white rounded-full flex items-center justify-center mx-auto text-sm">
              <CheckCircleCheck className="w-5 h-5 animate-bounce" />
            </div>
            <p className="text-sm font-semibold text-[#1a1c1b] leading-relaxed">
              {successMsg}
            </p>
            <p className="text-xs text-slate-500 animate-pulse">
              Vui lòng đợi giây lát, đang chuyển hướng sang Sơ Đồ Bàn...
            </p>
          </div>
        ) : (
          <form onSubmit={handleGuestCheckIn} className="space-y-5">
            {/* Table QR simulation picker */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#444748] font-bold mb-2">
                Bàn Khách Đang Ngồi (Quét QR hoặc Chọn Bàn Trống)
              </label>
              <select
                value={selectedTableNumber}
                onChange={(e) => setSelectedTableNumber(e.target.value)}
                className="w-full h-11 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs text-[#1a1c1b] focus:ring-0 input-gold-focus shadow-xs"
              >
                {emptyTables.length > 0 ? (
                  emptyTables.map((t) => (
                    <option key={t.id} value={t.number}>
                      Bàn {t.number} - {t.area} (
                      {t.status === "empty" ? "Còn Trống" : ""})
                    </option>
                  ))
                ) : (
                  <option value="">-- Toàn bộ hệ thống kín bàn --</option>
                )}
                {/* Fallbacks */}
                {tables
                  .filter((t) => t.status !== "empty")
                  .map((t) => (
                    <option key={t.id} value={t.number}>
                      Bàn {t.number} - {t.area} (Hiện Đang Có Khách)
                    </option>
                  ))}
              </select>
            </div>

            {/* Guest Name input */}
            <div>
              <label
                className="block text-xs uppercase tracking-wider text-[#444748] font-bold mb-2"
                htmlFor="guestName"
              >
                Họ &amp; Tên Trưởng Nhóm
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#c4c7c8] opacity-80" />
                <input
                  type="text"
                  id="guestName"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Nhập tên của quý khách (Không bắt buộc)"
                  className="w-full h-11 pl-11 pr-4 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs placeholder-[#c4c7c8]/80 text-[#1a1c1b] focus:ring-0 input-gold-focus shadow-xs"
                />
              </div>
            </div>

            {/* Guest count */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#444748] font-bold mb-2">
                Số Lượng Khách Dự Tiệc
              </label>
              <div className="flex items-center justify-between border border-[#c4c7c8]/30 rounded-lg p-2.5 bg-slate-50 shadow-xs">
                <span className="text-xs text-slate-500 font-mono flex items-center gap-1.5 pl-1.5">
                  <Users className="w-4 h-4 text-[#735c00]" /> {guestCount}{" "}
                  người
                </span>
                <div className="flex bg-white gap-1 rounded-md border border-slate-200/50 p-0.5">
                  {[1, 2, 4, 6, 8, 10].map((num) => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => setGuestCount(num)}
                      className={`w-8 h-7 text-xs font-semibold rounded ${guestCount === num ? "bg-[#735c00] text-white" : "text-slate-700 hover:bg-slate-50"}`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Enter & Submit Button with gold shimmer effects */}
            <button
              type="submit"
              className="w-full h-12 bg-linear-to-r from-[#735c00] to-[#574500] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-lg shadow-md hover:shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              Chúc Mừng Đặt Bàn <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Elegant Michelin recommendation tag footer */}
        <div className="border-t border-slate-100 pt-5 text-center flex flex-col items-center justify-center gap-1">
          <p className="text-[11px] text-[#444748] font-sans flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
            <span>Trải nghiệm dịch vụ chuẩn 3 sao Michelin đầy tinh tế</span>
          </p>
          <p className="text-[9.5px] text-slate-400 font-mono">
            Lumière Dining | Hoạt động từ 11:00 - 23:00 hàng ngày
          </p>
        </div>
      </div>
    </div>
  );
}

// Inline fallback for CheckCircle
function CheckCircleCheck(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
