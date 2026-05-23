/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  CreditCard,
  Wallet,
  Banknote,
  Receipt,
  Printer,
  Scissors,
  FileCheck2,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

export default function CashierTerminalView({
  tables,
  setTables,
  onPrintReceipt,
  activeTableChoice,
}) {
  const activeTables = tables.filter(
    (t) => t.status !== "empty" && t.orders.length > 0,
  );
  const [selectedTableId, setSelectedTableId] = useState(
    activeTableChoice ? activeTableChoice.id : activeTables[0]?.id || null,
  );

  const [paymentMethod, setPaymentMethod] = useState("Card");
  const [voucherCode, setVoucherCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [voucherError, setVoucherError] = useState("");
  const [voucherSuccess, setVoucherSuccess] = useState("");
  // Splitting bill features
  const [splitMode, setSplitMode] = useState(false);
  const [splitPercentage, setSplitPercentage] = useState(50); // Split by half as standard

  const currentTable = tables.find((t) => t.id === selectedTableId);

  // Apply voucher code checker
  const applyVoucher = () => {
    const code = voucherCode.trim().toUpperCase();
    if (!code) return;

    if (code === "LUMIERE15") {
      setDiscountRate(0.15);
      setVoucherSuccess(
        "Áp dụng mã LUMIERE15 giảm 15% tổng hoá đơn thành công!",
      );
      setVoucherError("");
    } else if (code === "MCHELIN20") {
      setDiscountRate(0.2);
      setVoucherSuccess(
        "Áp dụng mã MICHELIN20 ưu đãi đặc biệt 20% thành công!",
      );
      setVoucherError("");
    } else if (code === "GOLDVIP") {
      setDiscountRate(0.3);
      setVoucherSuccess("Áp dụng đặc quyền Thẻ Vàng VIP giảm 30% thành công!");
      setVoucherError("");
    } else {
      setVoucherError("Mã khuyến mãi không hợp lệ hoặc đã hết hạn.");
      setVoucherSuccess("");
      setDiscountRate(0);
    }
  };

  // Calculations
  const calculateSubtotal = () => {
    if (!currentTable) return 0;
    return currentTable.orders.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );
  };

  const subtotal = calculateSubtotal();
  const taxRate = 0.08; // 8% VAT
  const vatAmount = subtotal * taxRate;
  const serviceCharge = subtotal * 0.05; // 5% Service
  const discountAmount = subtotal * discountRate;
  const finalTotal = subtotal - discountAmount + vatAmount + serviceCharge;

  // Split bill calculations
  const splitTotal = finalTotal * (splitPercentage / 100);

  const handleCheckout = () => {
    if (!currentTable) return;

    // Reset Table back to empty after successful checkout
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === currentTable.id) {
          return {
            ...t,
            status: "empty",
            guestCount: 0,
            checkInTime: "",
            orders: [],
            waiterName: undefined,
            billId: undefined,
          };
        }
        return t;
      }),
    );

    // Call printable voucher receiver
    onPrintReceipt(
      currentTable,
      subtotal,
      discountAmount,
      finalTotal,
      paymentMethod,
      voucherCode,
    );

    alert(
      `Thanh toán thành công Bàn ${currentTable.number}! Hoá đơn trị giá ${finalTotal.toLocaleString("vi-VN")}đ đã được ghi nhận vào doanh thu.`,
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Tables picker pane left side */}
      <div className="lg:col-span-4 bg-white rounded-xl border border-[#c4c7c8]/20 p-5 space-y-4">
        <div className="border-b border-[#c4c7c8]/10 pb-3">
          <h3 className="font-serif text-lg font-medium text-[#1a1c1b] flex items-center gap-2">
            <Receipt className="w-5 h-5 text-[#735c00]" /> Danh Sách Bàn Thanh
            Toán
          </h3>
          <p className="text-xs text-[#444748] mt-1">
            Chọn bàn đang hoạt động để làm việc
          </p>
        </div>

        {activeTables.length > 0 ? (
          <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
            {activeTables.map((t) => {
              const tableSum = t.orders.reduce(
                (sum, item) => sum + item.unitPrice * item.quantity,
                0,
              );
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setSelectedTableId(t.id);
                    setVoucherError("");
                    setVoucherSuccess("");
                    setDiscountRate(0);
                    setVoucherCode("");
                  }}
                  className={`w-full text-left p-3.5 rounded-lg border flex justify-between items-center transition-all cursor-pointer ${selectedTableId === t.id ? "border-[#735c00] bg-[#735c00]/5 ring-1 ring-[#735c00]/30" : "border-slate-100 hover:bg-slate-50"}`}
                >
                  <div className="space-y-1">
                    <span className="font-serif text-sm font-semibold text-[#1a1c1b]">
                      Bàn {t.number}
                    </span>
                    <div className="text-[11px] text-[#444748] font-mono">
                      {t.area} • {t.guestCount} khách
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="font-mono text-xs font-semibold text-[#735c00]">
                      {tableSum.toLocaleString("vi-VN")}đ
                    </div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400">
                      Xem Bill
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-slate-400 bg-slate-50 rounded-lg italic p-4">
            Hiện không có bàn nào đang hoạt động có gọi món. Vui lòng quay lại
            Sơ Đồ Bàn để mở bàn và thêm món trước.
          </div>
        )}

        {/* Informative alert widgets */}
        <div className="p-3 bg-amber-50 rounded-lg text-[11px] text-amber-800 space-y-1 border border-amber-100/50">
          <div className="font-bold uppercase tracking-wider flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> Mã Giảm Giá Trải Nghiệm Thử
            Nghiệm:
          </div>
          <ul className="list-disc leading-relaxed pl-4 font-mono">
            <li>LUMIERE15: Giảm ngay 15%</li>
            <li>MICHELIN20: Giảm ngay 20%</li>
            <li>GOLDVIP: Giảm ngay 30%</li>
          </ul>
        </div>
      </div>

      {/* Checkout detail workspace right side */}
      <div className="lg:col-span-8 bg-white rounded-xl border border-[#c4c7c8]/20 p-6 space-y-6">
        {currentTable ? (
          <div>
            {/* Table detail head */}
            <div className="flex justify-between items-start border-b border-[#c4c7c8]/10 pb-4">
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-mono tracking-widest opacity-60">
                  MÃ HÓA ĐƠN: {currentTable.billId || "#INV-8400"}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#1a1c1b]">
                  Chi tiết Hoá Đơn Bàn {currentTable.number}
                </h3>
                <p className="text-xs text-[#444748]">
                  Khu vực: {currentTable.area} • Phục vụ bởi:{" "}
                  {currentTable.waiterName || "Lumière Host"}
                </p>
              </div>
              <button
                onClick={() => setSplitMode(!splitMode)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-1 ${splitMode ? "bg-amber-600 border-transparent text-white" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}
              >
                <Scissors className="w-3.5 h-3.5" />{" "}
                {splitMode ? "Tắt Tách Bill" : "Tách Hoá Đơn"}
              </button>
            </div>

            {/* Split bill controls slider */}
            {splitMode && (
              <div className="bg-amber-50 border border-amber-100/60 p-4 rounded-lg space-y-3 my-4">
                <div className="flex justify-between text-xs font-semibold text-amber-900">
                  <span className="flex items-center gap-1">
                    <Scissors className="w-3.5 h-3.5" /> Tách phần thanh toán
                    hiện tại:
                  </span>
                  <span className="font-mono text-sm">
                    {splitPercentage}% ({splitTotal.toLocaleString("vi-VN")}đ)
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="90"
                  step="10"
                  value={splitPercentage}
                  onChange={(e) => setSplitPercentage(parseInt(e.target.value))}
                  className="w-full accent-amber-700 bg-amber-200 h-2 rounded-lg cursor-pointer"
                />

                <p className="text-[10px] text-amber-700 italic">
                  Hỗ trợ tách thanh toán cho nhóm khách lẻ đi cùng. Khách hàng
                  thứ nhất trả {splitPercentage}%, khách hàng thứ hai hoặc tập
                  thể trả {100 - splitPercentage}% còn lại.
                </p>
              </div>
            )}

            {/* Items list with premium dotted dividers */}
            <div className="my-6 space-y-3">
              <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Danh Mục Món Ăn & Đồ Uống
              </div>
              <div
                id="receipt-items-container"
                className="space-y-2 max-h-[220px] overflow-y-auto pr-2"
              >
                {currentTable.orders.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center text-sm py-1"
                  >
                    <div className="space-y-0.5">
                      <span className="semibold text-[#1a1c1b]">
                        {item.name}
                      </span>
                      <div className="text-xs text-slate-400 font-mono">
                        Đơn giá: {item.unitPrice.toLocaleString("vi-VN")}đ
                      </div>
                    </div>
                    <div className="flex items-center gap-5 font-mono text-xs">
                      <div className="text-slate-600 text-right">
                        x {item.quantity}
                      </div>
                      <div className="font-semibold text-right min-w-[80px]">
                        {(item.unitPrice * item.quantity).toLocaleString(
                          "vi-VN",
                        )}
                        đ
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="h-[1px] dash-border-bottom w-full my-4" />
            </div>

            {/* Financial Calculations breakdown block */}
            <div className="my-6 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Cộng tiền sản phẩm:</span>
                <span className="font-mono font-medium">
                  {subtotal.toLocaleString("vi-VN")}đ
                </span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Ưu đãi giảm giá ({discountRate * 100}%):</span>
                  <span className="font-mono font-medium">
                    -{discountAmount.toLocaleString("vi-VN")}đ
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Phí phục vụ phục vụ phòng (5%):</span>
                <span className="font-mono font-medium">
                  {(subtotal * 0.05).toLocaleString("vi-VN")}đ
                </span>
              </div>

              <div className="flex justify-between">
                <span>Thuế giá trị gia tăng VAT (8%):</span>
                <span className="font-mono font-medium">
                  {vatAmount.toLocaleString("vi-VN")}đ
                </span>
              </div>

              {splitMode && (
                <div className="flex justify-between text-yellow-800 font-medium">
                  <span>Tách hoá đơn hiện tại ({splitPercentage}%):</span>
                  <span className="font-mono">
                    {splitTotal.toLocaleString("vi-VN")}đ
                  </span>
                </div>
              )}

              <div className="flex justify-between text-base font-serif font-bold text-[#1a1c1b] border-t border-[#c4c7c8]/15 pt-3">
                <span className="text-sm">TỔNG CỘNG THANH TOÁN:</span>
                <span className="font-mono text-[#735c00]">
                  {finalTotal.toLocaleString("vi-VN")}đ
                </span>
              </div>
            </div>

            {/* Loyalty Vouchers Apply Box */}
            <div className="space-y-2 border-t border-[#c4c7c8]/10 pt-4">
              <label className="block text-xs uppercase tracking-wider text-[#444748] font-semibold">
                Ưu Đãi & Gift Voucher
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={voucherCode}
                  onChange={(e) => setVoucherCode(e.target.value)}
                  placeholder="Nhập mã giảm giá: LUMIERE15..."
                  className="w-full h-10 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs placeholder-[#c4c7c8]/80 text-[#1a1c1b] focus:ring-0 input-gold-focus shadow-xs uppercase font-mono"
                />

                <button
                  type="button"
                  onClick={applyVoucher}
                  className="px-4 bg-[#735c00] hover:bg-[#574500] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Áp Dụng
                </button>
              </div>

              {voucherError && (
                <p className="text-[11px] text-red-600 font-medium">
                  {voucherError}
                </p>
              )}
              {voucherSuccess && (
                <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 inline text-emerald-500" />{" "}
                  {voucherSuccess}
                </p>
              )}
            </div>

            {/* Payment options Selector */}
            <div className="space-y-2 mt-4">
              <label className="block text-xs uppercase tracking-wider text-[#444748] font-semibold">
                Hình Thức Thanh Toán
              </label>
              <div className="grid grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("Card")}
                  className={`py-3.5 px-2 rounded-lg border text-center transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${paymentMethod === "Card" ? "border-[#735c00] bg-[#735c00]/5 text-[#735c00] font-semibold" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
                >
                  <CreditCard className="w-5 h-5 text-slate-400 group-hover:text-[#735c00]" />
                  <span className="text-[10.5px]">Thẻ ngân hàng</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("Cash")}
                  className={`py-3.5 px-2 rounded-lg border text-center transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${paymentMethod === "Cash" ? "border-[#735c00] bg-[#735c00]/5 text-[#735c00] font-semibold" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
                >
                  <Banknote className="w-5 h-5 text-slate-400" />
                  <span className="text-[10.5px]">Tiền mặt</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("E-Wallet")}
                  className={`py-3.5 px-2 rounded-lg border text-center transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${paymentMethod === "E-Wallet" ? "border-[#735c00] bg-[#735c00]/5 text-[#735c00] font-semibold" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
                >
                  <Wallet className="w-5 h-5 text-slate-400" />
                  <span className="text-[10.5px]">Ví điện tử</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("Transfer")}
                  className={`py-3.5 px-2 rounded-lg border text-center transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${paymentMethod === "Transfer" ? "border-[#735c00] bg-[#735c00]/5 text-[#735c00] font-semibold" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
                >
                  <FileCheck2 className="w-5 h-5 text-slate-400" />
                  <span className="text-[10.5px]">Chuyển khoản</span>
                </button>
              </div>
            </div>

            {/* Check-Out Fire Button */}
            <button
              onClick={handleCheckout}
              className="w-full h-12 bg-[#735c00] hover:bg-[#574500] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-lg mt-6 shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] transition-all"
            >
              <Printer className="w-4 h-4" /> Hoàn Tất Thanh Toán & In Biên Lai
            </button>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center py-20 text-[#c4c7c8]/50 text-slate-400">
            <Receipt className="w-14 h-14 mb-3 text-slate-300 stroke-[1.25]" />
            <h4 className="font-serif text-lg font-medium text-[#1a1c1b] mb-1">
              Thiết bị thu ngân Lumière
            </h4>
            <p className="text-xs max-w-sm">
              Chọn một bàn có hoá đơn chưa thanh toán ở danh sách phía trái để
              thực hiện quy trình quyết toán.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
