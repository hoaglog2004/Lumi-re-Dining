/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import {
  Printer,
  QrCode,
  Sparkles,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";

export default function VoucherReceiptView({ receiptData, onBack }) {
  const triggerPrint = () => {
    window.print();
  };

  const getPaymentName = (method) => {
    switch (method) {
      case "Card":
        return "Thẻ ngân hàng (Visa/Master)";
      case "Cash":
        return "Tiền mặt (VND)";
      case "E-Wallet":
        return "Ví điện tử MoMo/ZaloPay";
      case "Transfer":
        return "Chuyển khoản VietQR";
      default:
        return method;
    }
  };

  return (
    <div className="max-w-md mx-auto py-6 px-4">
      <button
        onClick={onBack}
        className="mb-6 text-xs text-[#735c00] hover:underline flex items-center gap-1.5 font-medium cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Quay lại thu ngân
      </button>

      {receiptData ? (
        <div className="space-y-6">
          {/* Action Trigger printable banner */}
          <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg text-emerald-800 text-xs flex justify-between items-center">
            <span className="flex items-center gap-1.5 font-semibold">
              <CheckCircle className="w-4 h-4 text-emerald-500" /> Hoá đơn của
              bạn đã sẵn sàng!
            </span>
            <button
              onClick={triggerPrint}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Printer className="w-3 h-3" /> In hoá đơn (PDF)
            </button>
          </div>

          {/* Physical Thermal styled card paper layout */}
          <div className="bg-white rounded-xl shadow-lg border border-slate-200/60 p-6 md:p-8 space-y-6 relative overflow-hidden text-[#1a1c1b] font-mono select-none">
            {/* Elegant luxury background decorations */}
            <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-yellow-700 via-[#735c00] to-yellow-700" />

            {/* Card Header details */}
            <div className="text-center space-y-1.5 border-b border-slate-100 pb-5">
              <h1 className="font-serif text-2xl font-bold Tracking-[0.1em] text-[#735c00]">
                LUMIÈRE DINING
              </h1>
              <p className="text-[10px] text-slate-500 uppercase font-medium">
                Bản Giao Hưởng Ẩm Thực Michelin
              </p>
              <p className="text-[10px] text-slate-400">
                20 Lê Thánh Tôn, Bến Nghé, Quận 1, TP. HCM
              </p>
              <p className="text-[10px] text-slate-400">
                Hotline: 028 3822 9999 • MST: 0316489401
              </p>
            </div>

            {/* Receipt metadata section */}
            <div className="grid grid-cols-2 gap-y-2 text-[11px] text-slate-600">
              <div>
                Số bàn:{" "}
                <span className="text-[#1a1c1b] font-bold">
                  Bàn {receiptData.table.number}
                </span>
              </div>
              <div className="text-right">
                Khu vực:{" "}
                <span className="font-bold text-[#1a1c1b]">
                  {receiptData.table.area}
                </span>
              </div>
              <div>
                Hóa đơn số:{" "}
                <span className="text-slate-800 font-bold">
                  {receiptData.invoiceNo}
                </span>
              </div>
              <div className="text-right">
                Ngày in: <span>{receiptData.dateString}</span>
              </div>
              <div>
                Nhân viên phục vụ:{" "}
                <span className="text-slate-800">
                  {receiptData.table.waiterName || "Lê Hoàng Phục vụ"}
                </span>
              </div>
              <div className="text-right">
                Trạng thái:{" "}
                <span className="text-emerald-700 font-bold">
                  ĐÃ THANH TOÁN
                </span>
              </div>
            </div>

            <div className="h-[1px] dash-border-bottom w-full my-4" />

            {/* Line items billed list */}
            <div className="space-y-3">
              <div className="grid grid-cols-12 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <div className="col-span-6">Tên món / Thức uống</div>
                <div className="col-span-2 text-center">SL</div>
                <div className="col-span-4 text-right">Thành tiền</div>
              </div>

              <div className="space-y-2.5">
                {receiptData.table.orders.length > 0 ? (
                  receiptData.table.orders.map((item, id) => (
                    <div
                      key={id}
                      className="grid grid-cols-12 text-xs text-slate-700"
                    >
                      <div className="col-span-6 space-y-0.5">
                        <span className="font-medium text-slate-900">
                          {item.name}
                        </span>
                        {item.note && (
                          <div className="text-[9px] text-[#735c00] italic">
                            *{item.note}
                          </div>
                        )}
                      </div>
                      <div className="col-span-2 text-center text-slate-600">
                        {item.quantity}
                      </div>
                      <div className="col-span-4 text-right font-medium text-slate-900">
                        {(item.unitPrice * item.quantity).toLocaleString(
                          "vi-VN",
                        )}
                        đ
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic py-2 text-center">
                    Không có món ăn trong biên lai này
                  </p>
                )}
              </div>
            </div>

            <div className="h-[1px] dash-border-bottom w-full my-4" />

            {/* Breakdown total stats */}
            <div className="space-y-2 text-[11px] text-slate-600">
              <div className="flex justify-between">
                <span>Cộng tiền hàng:</span>
                <span className="font-medium">
                  {receiptData.subtotal.toLocaleString("vi-VN")}đ
                </span>
              </div>

              {receiptData.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>
                    Ưu đãi áp dụng ({receiptData.voucherCode || "VOUCHER"}):
                  </span>
                  <span>-{receiptData.discount.toLocaleString("vi-VN")}đ</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Phí dịch vụ VIP (5%):</span>
                <span>
                  {(receiptData.subtotal * 0.05).toLocaleString("vi-VN")}đ
                </span>
              </div>

              <div className="flex justify-between">
                <span>Thuế giá trị gia tăng VAT (8%):</span>
                <span>
                  {(receiptData.subtotal * 0.08).toLocaleString("vi-VN")}đ
                </span>
              </div>

              <div className="flex justify-between text-sm font-bold text-[#1a1c1b] border-t border-slate-100 pt-3">
                <span className="font-serif uppercase tracking-widest text-[#735c00]">
                  TỔNG SỐ TIỀN THU:
                </span>
                <span className="font-sans font-bold text-[#735c00] text-base">
                  {receiptData.finalTotal.toLocaleString("vi-VN")}đ
                </span>
              </div>

              <div className="text-[10px] text-slate-500 mt-2 italic flex justify-between">
                <span>Thanh toán qua:</span>
                <span className="font-bold">
                  {getPaymentName(receiptData.paymentMethod)}
                </span>
              </div>
            </div>

            {/* Dotted border line */}
            <div className="h-[1px] dash-border-bottom w-full my-4" />

            {/* QR block code with pattern background */}
            <div className="flex flex-col items-center justify-center p-4 rounded-xl border border-dashed border-slate-200">
              <p className="text-[10px] text-slate-400 font-sans tracking-wide mb-3 uppercase text-center">
                Quét mã nhận Hoá đơn Điện tử & Tích Luỹ Điểm
              </p>

              {/* Interactive simulated QR */}
              <div className="w-28 h-28 p-1 bg-white border border-slate-300 rounded-lg flex items-center justify-center cursor-pointer hover:scale-105 transition-transform duration-200 shadow-sm relative group">
                <div className="w-full h-full qr-pattern rounded flex items-center justify-center opacity-80" />
                <QrCode className="absolute w-12 h-12 text-[#1a1c1b] bg-white p-1 rounded-md" />
              </div>

              <span className="text-[9px] text-[#735c00] font-sans font-bold mt-2.5">
                Mã tích điểm: LUMIERE-LOYAL-2026
              </span>
            </div>

            {/* Elegant footer quotes */}
            <div className="text-center space-y-1.5 pt-4 border-t border-slate-100">
              <div className="text-[11px] font-serif text-[#735c00] italic font-semibold flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-yellow-600 animate-spin" />{" "}
                Bon Appétit • Hẹn Gặp Lại Quý Khách{" "}
                <Sparkles className="w-3.5 h-3.5 text-yellow-600 animate-spin" />
              </div>
              <p className="text-[9px] text-slate-400">
                Thiết kế bởi Lumière Dining Suite • Lưu giữ biên lai làm quà lưu
                niệm
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center p-8 bg-slate-50 rounded-lg border border-[#c4c7c8]/20">
          <p className="text-xs text-slate-400">
            Không có dữ liệu hoá đơn. Vui lòng thanh toán tại bàn trước.
          </p>
        </div>
      )}
    </div>
  );
}
