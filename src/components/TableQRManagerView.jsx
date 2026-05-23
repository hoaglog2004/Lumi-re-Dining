/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  QrCode,
  Download,
  SlidersHorizontal,
  Eye,
  Sparkles,
} from "lucide-react";

export default function TableQRManagerView({ tables, onSimulateScan }) {
  const [qrSize, setQrSize] = useState("Medium (10x10cm)");
  const [logoStyle, setLogoStyle] = useState("None");
  const [testTableNum, setTestTableNum] = useState("01");

  const [downloadSuccess, setDownloadSuccess] = useState("");

  const triggerDownloadMock = (tableNum) => {
    setDownloadSuccess(
      `Đang tải gói hình ảnh chất lượng cao PNG cho Mã QR Code Bàn ${tableNum}...`,
    );
    setTimeout(() => {
      setDownloadSuccess("");
      alert(
        `Đã tải xuống thành công tài nguyên vector Lumiere_QR_Table_${tableNum}.zip (Định dạng SVG, PDF, PNG siêu nét 300 DPI).`,
      );
    }, 1500);
  };

  const currentTestTable =
    tables.find((t) => t.number === testTableNum) || tables[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Control configurator panel left */}
      <div className="lg:col-span-5 bg-white rounded-xl border border-[#c4c7c8]/20 p-5 space-y-5">
        <div className="border-b border-[#c4c7c8]/10 pb-3">
          <h3 className="font-serif text-lg font-medium text-[#1a1c1b] flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#735c00]" /> Cấu Hình Mã
            QR Đặt Bàn
          </h3>
          <p className="text-xs text-[#444748] mt-1">
            Cài đặt kích thước sticker dán trên bàn mặt đá
          </p>
        </div>

        <div className="space-y-4 text-xs">
          {/* Sizes options */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2">
              Kích thước in nhãn dán
            </label>
            <select
              value={qrSize}
              onChange={(e) => setQrSize(e.target.value)}
              className="w-full h-10 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-[#1a1c1b] focus:ring-0 input-gold-focus cursor-pointer"
            >
              <option>Small (5x5cm) - Thích hợp giá gỗ nhỏ</option>
              <option>Medium (10x10cm) - Kích thước bàn tiêu chuẩn</option>
              <option>Large (15x15cm) - Thích hợp dán chân quầy bar</option>
            </select>
          </div>

          {/* Center Logo branding */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2">
              Thêm Logo Định Danh Trung Tâm
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setLogoStyle("None")}
                className={`py-2 px-3 text-center border rounded-lg transition-all cursor-pointer ${logoStyle === "None" ? "border-[#735c00] bg-[#735c00]/5 font-bold text-[#735c00]" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
              >
                Không logo (Mặc định)
              </button>
              <button
                type="button"
                onClick={() => setLogoStyle("Crown")}
                className={`py-2 px-3 text-center border rounded-lg transition-all cursor-pointer ${logoStyle === "Crown" ? "border-[#735c00] bg-[#735c00]/5 font-bold text-[#735c00]" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
              >
                Vương miện chữ L
              </button>
            </div>
          </div>

          {/* Test Selector */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2">
              Xem chi tiết Bàn mẫu
            </label>
            <select
              value={testTableNum}
              onChange={(e) => setTestTableNum(e.target.value)}
              className="w-full h-10 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-[#1a1c1b] focus:ring-0 input-gold-focus cursor-pointer"
            >
              {tables.map((t) => (
                <option key={t.id} value={t.number}>
                  Bàn {t.number} - {t.area}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Download premium full pack button */}
        <button
          onClick={() => triggerDownloadMock(testTableNum)}
          className="w-full h-11 bg-[#735c00] hover:bg-[#574500] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2 active:scale-95"
        >
          <Download className="w-4 h-4" /> Tải về Gói In Cho Bàn {testTableNum}
        </button>

        {downloadSuccess && (
          <p className="text-[11px] text-[#735c00] font-medium font-mono animate-pulse">
            {downloadSuccess}
          </p>
        )}

        <div className="p-3.5 bg-yellow-50 rounded-lg text-[10.5px] text-yellow-850 leading-relaxed border border-yellow-100">
          <span className="font-bold uppercase tracking-wider block mb-1">
            Quy định dán nhãn:
          </span>{" "}
          Hãy chắc chắn in nhãn bằng decal chống nước chuyên dụng siêu bóng,
          giúp tránh bám mỡ mặt đá, đồng thời hỗ trợ khách quét gọi món chuẩn
          nhất.
        </div>
      </div>

      {/* Visual Live output preview area right */}
      <div className="lg:col-span-7 bg-white rounded-xl border border-[#c4c7c8]/20 p-6 space-y-6">
        <h3 className="font-serif text-lg font-semibold text-[#1a1c1b] border-b pb-4 flex items-center gap-1.5">
          <Eye className="w-5 h-5 text-[#735c00]" />
          Xem Thử Nhãn In Thực Tế (Physical QR Sticker Mockup)
        </h3>

        {/* Real life sticker showcase cardboard */}
        <div className="bg-slate-50 rounded-xl p-8 flex flex-col items-center justify-center border border-slate-100 relative overflow-hidden shadow-xs">
          {/* Elegant gold corner lines representing real decal paper */}
          <div className="w-[180px] h-[180px] bg-white rounded-2xl p-6 shadow-md border-3 border-[#735c00] hover:scale-105 transition-transform duration-300 relative flex flex-col items-center justify-center space-y-3">
            {/* Crown decoration in code corner */}
            <span className="absolute top-1.5 left-2 text-[9px] uppercase tracking-widest text-[#735c00] font-bold font-mono">
              Lumiere
            </span>
            <span className="absolute top-1.5 right-2 text-[8px] uppercase tracking-wider text-[#444748]">
              Table
            </span>

            {/* QR Pattern block */}
            <div className="w-24 h-24 p-1 bg-white border border-[#c4c7c8]/40 rounded-lg flex items-center justify-center relative shadow-sm">
              <div className="w-full h-full qr-pattern rounded opacity-80" />
              {/* Central integrated Logo badge if requested */}
              {logoStyle === "Crown" && (
                <div className="absolute w-7 h-7 bg-white rounded-md flex items-center justify-center shadow-md border border-[#c4c7c8]/15 text-[#735c00] font-serif font-bold text-sm">
                  L
                </div>
              )}
            </div>

            {/* Sub information tag */}
            <div className="text-center">
              <div className="font-serif text-2xl font-black text-slate-900 leading-none">
                BÀN {currentTestTable.number}
              </div>
              <span className="text-[8px] uppercase tracking-widest text-slate-400 font-mono font-semibold block mt-1">
                {currentTestTable.area}
              </span>
            </div>
          </div>

          <div className="text-center mt-6 space-y-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#735c00]">
              <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-spin" />{" "}
              Thiết lập nhãn dán cho Bàn {currentTestTable.number} thành công
            </span>
            <p className="text-[10px] text-slate-400 font-mono">
              Độ phân giải: 1200 x 1200 px • Loại in: Nhám mờ phủ bóng Acrylic
            </p>

            {onSimulateScan && (
              <button
                type="button"
                onClick={() => onSimulateScan(currentTestTable.id)}
                className="mt-3.5 px-4 h-9 bg-amber-500 text-black hover:bg-amber-600 hover:text-black text-xs font-bold rounded-lg border border-yellow-600/20 flex items-center gap-1.5 transition-all cursor-pointer mx-auto shadow-xs active:scale-95"
              >
                <QrCode className="w-4 h-4 text-black stroke-[2.5]" />
                <span>
                  📱 Khách quét QR: Mở Đặt món cho Bàn {currentTestTable.number}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Master sheet preview cards of multiple QRs */}
        <div className="space-y-3">
          <span className="block text-xs uppercase tracking-wider text-slate-400 font-bold">
            Danh sách tất cả 20 thực thể bàn của Lumière:
          </span>
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 max-h-[160px] overflow-y-auto pr-1">
            {tables.map((table) => (
              <div
                key={table.id}
                className="bg-white p-2.5 rounded-lg border border-slate-200/60 hover:border-[#735c00]/30 transition-all text-center flex flex-col items-center justify-center space-y-1 group hover:shadow-xs"
              >
                <div className="w-10 h-10 qr-pattern rounded border border-slate-100 group-hover:scale-95 transition-transform" />
                <span className="font-serif text-xs font-bold text-slate-800 leading-none block">
                  Bàn {table.number}
                </span>
                <span className="text-[8px] text-slate-400 font-mono truncate max-w-full block">
                  {table.area === "Sảnh Chính"
                    ? "Sảnh"
                    : table.area === "Khu Vực VIP"
                      ? "VIP"
                      : "SânT"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
