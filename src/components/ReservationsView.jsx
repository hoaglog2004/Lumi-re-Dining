/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Calendar,
  Search,
  Plus,
  Users,
  Trash2,
  Sparkles,
  ClipboardList,
} from "lucide-react";

export default function ReservationsView({ reservations, setReservations }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDay, setSelectedDay] = useState(0); // 0 = Tất cả
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Form input states
  const [formName, setFormName] = useState("");
  const [formTime, setFormTime] = useState("19:00");
  const [formGuests, setFormGuests] = useState(4);
  const [formTable, setFormTable] = useState("T-02");
  const [formDay, setFormDay] = useState(3); // Wed as default

  const daysOfWeek = [
    { value: 0, label: "Toàn bộ tuần" },
    { value: 2, label: "Thứ Hai" },
    { value: 3, label: "Thứ Ba" },
    { value: 4, label: "Thứ Tư" },
    { value: 5, label: "Thứ Năm" },
    { value: 6, label: "Thứ Sáu" },
    { value: 7, label: "Thứ Bảy" },
    { value: 8, label: "Chủ Nhật" },
  ];

  // Filtering list
  const filteredReservations = reservations.filter((res) => {
    const matchesSearch =
      res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.table.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDay = selectedDay === 0 || res.dayOfWeek === selectedDay;
    return matchesSearch && matchesDay;
  });

  const getDayLabel = (dayNum) => {
    switch (dayNum) {
      case 2:
        return "Thứ 2";
      case 3:
        return "Thứ 3";
      case 4:
        return "Thứ 4";
      case 5:
        return "Thứ 5";
      case 6:
        return "Thứ 6";
      case 7:
        return "Thứ 7";
      case 8:
        return "Chủ Nhật";
      default:
        return `Thứ ${dayNum}`;
    }
  };

  const handleCreateReservation = (e) => {
    e.preventDefault();
    if (!formName.trim()) {
      alert("Vui lòng điền tên quý khách.");
      return;
    }

    const newRes = {
      id: Date.now().toString(),
      time: formTime,
      name: formName.trim(),
      guests: formGuests,
      table: formTable,
      status: "active",
      dayOfWeek: formDay,
    };

    setReservations((prev) => [newRes, ...prev]);
    alert(
      `Đặt lịch thành công cho khách ${formName} vào ${getDayLabel(formDay)} lúc ${formTime}!`,
    );
    setIsFormOpen(false);
    // reset form
    setFormName("");
    setFormGuests(4);
    setFormTable("T-02");
    setFormTime("19:00");
  };

  const setResStatus = (id, status) => {
    setReservations((prev) =>
      prev.map((res) => (res.id === id ? { ...res, status } : res)),
    );
  };

  const removeReservation = (id) => {
    setReservations((prev) => prev.filter((res) => res.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Reservations Table list */}
      <div className="lg:col-span-8 bg-white rounded-xl border border-[#c4c7c8]/20 p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#c4c7c8]/10 pb-4">
          <h3 className="font-serif text-lg font-semibold text-[#1a1c1b] flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#735c00]" />
            Lịch Hẹn Đặt Bàn Khách Hàng (Reservations Book)
          </h3>

          <button
            onClick={() => setIsFormOpen(true)}
            className="px-4 h-10 bg-[#735c00] hover:bg-[#574500] text-white text-xs font-semibold uppercase tracking-wider rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Ký gửi đặt bàn
          </button>
        </div>

        {/* Filters and search queries */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#c4c7c8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên khách đặt hoặc mã bàn..."
              className="w-full h-10 pl-10 pr-4 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs placeholder-[#c4c7c8]/85 text-[#1a1c1b] focus:ring-0 input-gold-focus shadow-xs"
            />
          </div>

          {/* Weekday tag picker */}
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 overflow-x-auto">
            {daysOfWeek.slice(0, 5).map((day) => (
              <button
                key={day.value}
                onClick={() => setSelectedDay(day.value)}
                className={`flex-1 text-[10px] font-semibold py-1.5 rounded-md min-w-[70px] whitespace-nowrap transition-all ${selectedDay === day.value ? "bg-white text-[#735c00] shadow-2xs font-extrabold" : "text-[#444748]"}`}
              >
                {day.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Reservations Table format */}
        <div className="overflow-x-auto rounded-lg border border-slate-200/60 shadow-xs">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-[10px] uppercase font-bold tracking-wider text-slate-500 font-mono">
                <th className="p-3">Họ Tên Quý Khách</th>
                <th className="p-3">Thời Gian</th>
                <th className="p-3">Mã Bàn</th>
                <th className="p-3">Số Ghế</th>
                <th className="p-3">Trạng Thái</th>
                <th className="p-3 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredReservations.length > 0 ? (
                filteredReservations.map((res) => {
                  const labelColors = {
                    active: "bg-amber-100 text-amber-800",
                    completed: "bg-emerald-100 text-emerald-800",
                    canceled: "bg-red-100 text-red-800",
                  };

                  const vietLabel = {
                    active: "Sắp diễn ra",
                    completed: "Đã phục vụ",
                    canceled: "Đã hủy bỏ",
                  };

                  return (
                    <tr
                      key={res.id}
                      className="hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="p-3 font-medium text-slate-900 font-serif text-sm">
                        {res.name}
                      </td>
                      <td className="p-3 font-mono space-y-0.5">
                        <div className="font-semibold text-slate-900">
                          {res.time}
                        </div>
                        <div className="text-[10px] text-slate-400 font-sans">
                          {getDayLabel(res.dayOfWeek)}
                        </div>
                      </td>
                      <td className="p-3 font-bold font-mono text-[#735c00]">
                        {res.table}
                      </td>
                      <td className="p-3 font-mono flex items-center gap-1 mt-1.5 pl-3">
                        <Users className="w-3.5 h-3.5 text-slate-400" />{" "}
                        {res.guests} khách
                      </td>
                      <td className="p-3">
                        <span
                          className={`inline-block px-1.5 py-0.5 text-[9.5px] rounded-[3px] font-bold uppercase tracking-wider ${labelColors[res.status]}`}
                        >
                          {vietLabel[res.status]}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1.5">
                        {res.status === "active" && (
                          <>
                            <button
                              onClick={() => setResStatus(res.id, "completed")}
                              className="px-2 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded text-[10px] font-semibold hover:bg-[#735c00]/5 transition-colors cursor-pointer"
                              title="Xác nhận nhận bàn"
                            >
                              Nhận bàn
                            </button>
                            <button
                              onClick={() => setResStatus(res.id, "canceled")}
                              className="px-1.5 py-1 text-slate-400 hover:text-red-600 rounded text-[10px] transition-colors"
                              title="Huỷ bàn đặt"
                            >
                              Huỷ lịch
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => removeReservation(res.id)}
                          className="text-slate-300 hover:text-red-500 p-1 rounded hover:bg-slate-50 cursor-pointer"
                          title="Xoá lịch ghi"
                        >
                          <Trash2 className="w-3.5 h-3.5 inline" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="p-8 text-center text-slate-400 italic font-medium bg-slate-50/50"
                  >
                    Chưa ghi nhận lịch hẹn đặt bàn nào cho khu vực chọn lọc hiện
                    tại.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking creator form helper */}
      <div className="lg:col-span-4 bg-white rounded-xl border border-[#c4c7c8]/20 p-5 space-y-4">
        <div className="border-b border-[#c4c7c8]/10 pb-3">
          <h4 className="font-serif text-base font-semibold text-[#1a1c1b] flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-[#735c00]" /> Lịch Hẹn Đặt
            Bàn Nhanh
          </h4>
          <p className="text-xs text-[#444748]">
            Nhập thông tin đăng ký phòng chuẩn hóa cho thực khách đặt trước.
          </p>
        </div>

        <form onSubmit={handleCreateReservation} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5">
              Tên quý khách đại diện
            </label>
            <input
              type="text"
              required
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="Ví dụ: Đại sứ quán Pháp Co."
              className="w-full h-10 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs placeholder-[#c4c7c8]/90 text-[#1a1c1b] focus:ring-0 input-gold-focus"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5">
                Ngày trong tuần
              </label>
              <select
                value={formDay}
                onChange={(e) => setFormDay(parseInt(e.target.value))}
                className="w-full h-10 px-2.5 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs text-[#1a1c1b] focus:ring-0 input-gold-focus cursor-pointer"
              >
                <option value={2}>Thứ Hai</option>
                <option value={3}>Thứ Ba</option>
                <option value={4}>Thứ Tư</option>
                <option value={5}>Thứ Năm</option>
                <option value={6}>Thứ Sáu</option>
                <option value={7}>Thứ Bảy</option>
                <option value={8}>Chủ Nhật</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5">
                Giờ đặt bàn
              </label>
              <input
                type="text"
                required
                value={formTime}
                onChange={(e) => setFormTime(e.target.value)}
                placeholder="VD: 19:30"
                className="w-full h-10 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs text-[#1a1c1b] focus:ring-0 input-gold-focus"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5">
                Mã bàn ưu tiên
              </label>
              <input
                type="text"
                required
                value={formTable}
                onChange={(e) => setFormTable(e.target.value)}
                placeholder="Ví dụ: V-05, T-04"
                className="w-full h-10 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs text-[#1a1c1b] focus:ring-0 input-gold-focus font-mono font-bold"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-1.5">
                Số lượng ghế khách
              </label>
              <input
                type="number"
                required
                value={formGuests}
                onChange={(e) =>
                  setFormGuests(Math.max(1, parseInt(e.target.value)))
                }
                className="w-full h-10 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs text-[#1a1c1b] focus:ring-0 input-gold-focus font-mono"
                min="1"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-11 bg-[#735c00] hover:bg-[#574500] text-white text-xs font-semibold uppercase tracking-widest rounded-lg transition-all cursor-pointer shadow-sm active:scale-95 flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-emerald-300" /> Đăng ký Đặt Bàn
            Ngay
          </button>
        </form>

        <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-[11px] text-indigo-800 leading-relaxed">
          <span className="font-bold">Mẹo phục vụ phòng vip:</span> Khi có khách
          đăng ký nhận phòng hoàn tất bằng nút <strong>Nhận bàn</strong>, hệ
          thống sẽ tự động cập nhật sơ đồ bàn tương ứng để nhân viên chuẩn bị
          tiếp đãi.
        </div>
      </div>
    </div>
  );
}
