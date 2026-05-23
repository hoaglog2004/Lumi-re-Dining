/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import {
  Clock,
  CheckCircle,
  AlertTriangle,
  ChefHat,
  Flame,
  Utensils,
} from "lucide-react";

export default function KitchenDisplaySystemView({ tables, setTables }) {
  // Flatten all order items from tables that are currently cooking or pending
  const getKitchenTickets = () => {
    const tickets = [];

    tables.forEach((t) => {
      if (t.status !== "empty") {
        t.orders.forEach((o) => {
          if (o.status === "pending" || o.status === "cooking") {
            tickets.push({
              tableId: t.id,
              tableNo: t.number,
              area: t.area,
              checkInTime: t.checkInTime,
              orderItem: o,
            });
          }
        });
      }
    });

    return tickets;
  };

  const tickets = getKitchenTickets();

  // Filter into categories
  const pendingTickets = tickets.filter(
    (tk) => tk.orderItem.status === "pending",
  );
  const cookingTickets = tickets.filter(
    (tk) => tk.orderItem.status === "cooking",
  );
  // Priority tickets feature notes or VIP area
  const priorityTickets = tickets.filter(
    (tk) => tk.area === "Khu Vực VIP" || tk.orderItem.note !== "",
  );

  const updateItemStatus = (tableId, itemId, status) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === tableId) {
          const updatedOrders = t.orders.map((o) => {
            if (o.id === itemId) {
              return { ...o, status };
            }
            return o;
          });

          // If all dishes are served, convert table status to "served"
          const hasUnserved = updatedOrders.some((o) => o.status !== "served");
          const nextTableStatus = hasUnserved ? "waiting" : "served";

          return {
            ...t,
            orders: updatedOrders,
            status: t.status === "issue" ? "issue" : nextTableStatus,
          };
        }
        return t;
      }),
    );
  };

  return (
    <div className="bg-[#121413] text-slate-100 rounded-xl border border-zinc-800 p-6 space-y-6">
      {/* KDS Header block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
            <h2 className="font-serif text-xl font-bold uppercase tracking-widest text-[#735c00] flex items-center gap-1">
              <ChefHat className="w-5 h-5 text-yellow-600" /> Bảng Điều Phối Bếp
              (KDS Backline)
            </h2>
          </div>
          <p className="text-xs text-zinc-400">
            Thiết bị quản trị dòng chảy chế biến của nhà hàng Lumière
          </p>
        </div>

        {/* Sync counters info */}
        <div className="flex items-center gap-6 font-mono text-xs">
          <div className="bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-md flex items-center gap-1.5 text-zinc-300">
            <Flame className="w-4 h-4 text-orange-400 shrink-0 animate-bounce" />{" "}
            Đang nấu:{" "}
            <span className="text-[#735c00] font-bold text-sm">
              {cookingTickets.length}
            </span>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-md flex items-center gap-1.5 text-zinc-300">
            <Utensils className="w-4 h-4 text-teal-400 shrink-0" /> Chờ chuẩn
            bị:{" "}
            <span className="text-sky-400 font-bold text-sm">
              {pendingTickets.length}
            </span>
          </div>
        </div>
      </div>

      {/* Main Backline grid content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* COLUMN 1: PENDING TICKETS */}
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-[#171a18] p-3 rounded-lg border-l-4 border-slate-500">
            <h3 className="text-xs uppercase font-bold tracking-widest text-slate-300 flex items-center gap-1.5">
              <span>Chờ chế biến</span>
              <span className="bg-zinc-800 px-1.5 py-0.5 rounded text-[10px] font-mono">
                {pendingTickets.length}
              </span>
            </h3>
            <span className="text-[10px] text-zinc-500 font-mono">
              Xếp hàng
            </span>
          </div>

          <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
            {pendingTickets.length > 0 ? (
              pendingTickets.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-900/60 p-4 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-serif font-semibold text-[#735c00]">
                      Bàn {t.tableNo}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      {t.area}
                    </span>
                  </div>

                  <div className="border-t border-zinc-800/85 pt-2">
                    <div className="text-xs font-semibold text-slate-200">
                      {t.orderItem.name}
                    </div>
                    <div className="text-sm font-bold text-slate-100 font-mono mt-1">
                      Số lượng: x{t.orderItem.quantity}
                    </div>
                    {t.orderItem.note && (
                      <div className="text-[10.5px] text-yellow-500/90 mt-1 italic flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 shrink-0" /> Chú ý:{" "}
                        {t.orderItem.note}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-2 text-[10.5px] text-zinc-500 font-mono">
                    <Clock className="w-3.5 h-3.5" /> Order vào{" "}
                    {t.checkInTime || "19:00"}
                  </div>

                  <button
                    onClick={() =>
                      updateItemStatus(t.tableId, t.orderItem.id, "cooking")
                    }
                    className="w-full py-1.5 bg-[#735c00]/20 hover:bg-[#735c00] hover:text-white border border-[#735c00]/30 text-[#735c00] text-[10.5px] font-semibold uppercase tracking-wider rounded transition-all cursor-pointer"
                  >
                    Bắt đầu chế biến
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-10 border border-dashed border-zinc-800 rounded-xl text-xs text-zinc-600">
                Thảnh thơi. Không có món nào chờ chế biến.
              </div>
            )}
          </div>
        </div>

        {/* COLUMN 2: ACTIVE COOKING TICKETS */}
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-[#1e1c14] p-3 rounded-lg border-l-4 border-amber-500">
            <h3 className="text-xs uppercase font-bold tracking-widest text-[#735c00] flex items-center gap-1.5">
              <span>Đang chế biến</span>
              <span className="bg-amber-950/40 text-[#735c00] px-1.5 py-0.5 rounded text-[10px] font-mono">
                {cookingTickets.length}
              </span>
            </h3>
            <span className="text-[10px] text-yellow-500 animate-pulse font-bold font-mono">
              Hỏa tốc
            </span>
          </div>

          <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
            {cookingTickets.length > 0 ? (
              cookingTickets.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-[#171612] p-4 rounded-xl border border-amber-500/15 shadow-sm space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-serif font-semibold text-yellow-600">
                      Bàn {t.tableNo}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">
                      Nấu {idx + 1}
                    </span>
                  </div>

                  <div className="border-t border-zinc-800 pt-2 pb-1">
                    <div className="text-xs font-semibold text-slate-100">
                      {t.orderItem.name}
                    </div>
                    <div className="text-sm font-bold text-yellow-550 mt-1 font-mono">
                      Số lượng: x{t.orderItem.quantity}
                    </div>
                    {t.orderItem.note && (
                      <div className="text-[10.5px] text-yellow-500 mt-1 italic flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 shrink-0" /> Chú ý:{" "}
                        {t.orderItem.note}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() =>
                      updateItemStatus(t.tableId, t.orderItem.id, "served")
                    }
                    className="w-full py-1.5 bg-[#735c00] hover:bg-[#574500] text-white text-[10.5px] font-semibold uppercase tracking-wider rounded transition-all cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> Hoàn thành món
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-10 border border-dashed border-zinc-800 rounded-xl text-xs text-zinc-600">
                Chưa có món nào được đưa lên giàn bếp lửa đỏ.
              </div>
            )}
          </div>
        </div>

        {/* COLUMN 3: PRIORITY VIP MONITORS */}
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-[#1f1617] p-3 rounded-lg border-l-4 border-rose-600">
            <h3 className="text-xs uppercase font-bold tracking-widest text-[#735c00] flex items-center gap-1.5">
              <span>Chú ý / VIP / Ghi chú đặc biệt</span>
              <span className="bg-rose-950/30 text-rose-400 px-1.5 py-0.5 rounded text-[10px] font-mono">
                {priorityTickets.length}
              </span>
            </h3>
            <span className="text-[10px] text-rose-500 font-bold">
              Cấp thiết
            </span>
          </div>

          <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
            {priorityTickets.length > 0 ? (
              priorityTickets.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-900 p-4 rounded-xl border border-rose-500/10 space-y-3 relative overflow-hidden"
                >
                  {/* VIP banner watermark */}
                  {t.area === "Khu Vực VIP" && (
                    <div className="absolute top-0 right-0 py-0.5 px-2 bg-gradient-to-l from-yellow-700 to-amber-600 text-white text-[8px] font-bold uppercase font-mono tracking-widest">
                      VIP CARD
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="text-sm font-serif font-bold text-rose-500">
                      Bàn {t.tableNo} ({t.area})
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono font-bold">
                      CA KHÓ
                    </span>
                  </div>

                  <div className="border-t border-zinc-800/80 pt-2 pb-1">
                    <div className="text-xs font-semibold text-slate-200">
                      {t.orderItem.name}
                    </div>
                    <div className="text-xs text-rose-300 font-mono mt-1 font-bold">
                      Số lượng: x{t.orderItem.quantity}
                    </div>
                    {t.orderItem.note ? (
                      <div className="p-2 bg-rose-500/10 rounded border border-rose-500/20 text-[#735c00] text-[11px] font-medium mt-1">
                        Yêu cầu: &quot;{t.orderItem.note}&quot;
                      </div>
                    ) : (
                      <div className="text-[10px] text-slate-400 mt-1 italic">
                        Yêu cầu phòng VIP tốc độ nhanh nhất có thể.
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {t.orderItem.status === "pending" ? (
                      <button
                        onClick={() =>
                          updateItemStatus(t.tableId, t.orderItem.id, "cooking")
                        }
                        className="w-full py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-semibold uppercase tracking-wider rounded transition-all cursor-pointer"
                      >
                        Bếp nhận nấu
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          updateItemStatus(t.tableId, t.orderItem.id, "served")
                        }
                        className="w-full py-1.5 bg-[#735c00] hover:bg-[#574500] text-white text-[10px] font-semibold uppercase tracking-wider rounded transition-all cursor-pointer flex items-center justify-center gap-0.5"
                      >
                        <CheckCircle className="w-3.5 h-3.5" /> Hoàn thành VIP
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 border border-dashed border-zinc-800 rounded-xl text-xs text-zinc-600">
                Tuyệt vời. Không có bàn VIP hoặc ghi chú phức tạp nào đang xếp
                hàng.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
