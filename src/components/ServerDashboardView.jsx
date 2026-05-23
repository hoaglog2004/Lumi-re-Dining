/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Users,
  Clock,
  CheckCircle2,
  UtensilsCrossed,
  Layers,
  AlertCircle,
  Trash2,
} from "lucide-react";

export default function ServerDashboardView({ tables, setTables, onOpenBill }) {
  const [selectedArea, setSelectedArea] = useState("Tất cả");
  const [selectedStatus, setSelectedStatus] = useState("Tất cả");
  const [activeTableId, setActiveTableId] = useState(1); // Default select first table for deep interactive fidelity

  // Areas
  const areas = ["Tất cả", "Sảnh Chính", "Khu Vực VIP", "Sân Thượng"];

  // Status counters
  const totalCount = tables.length;
  const emptyCount = tables.filter((t) => t.status === "empty").length;
  const waitingCount = tables.filter((t) => t.status === "waiting").length;
  const servedCount = tables.filter((t) => t.status === "served").length;
  const reservedCount = tables.filter((t) => t.status === "reserved").length;
  const issueCount = tables.filter((t) => t.status === "issue").length;

  // Filter tables
  const filteredTables = tables.filter((table) => {
    const areaMatch = selectedArea === "Tất cả" || table.area === selectedArea;
    const statusMatch =
      selectedStatus === "Tất cả" || table.status === selectedStatus;
    return areaMatch && statusMatch;
  });

  const activeTable = tables.find((t) => t.id === activeTableId);

  // Quick Action: Update Table Status
  const updateTableStatus = (tableId, status) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === tableId) {
          const wasEmpty = t.status === "empty";
          const updated = { ...t, status };
          if (status === "empty") {
            updated.guestCount = 0;
            updated.checkInTime = "";
            updated.orders = [];
            updated.waiterName = undefined;
            updated.billId = undefined;
          } else if (wasEmpty) {
            updated.guestCount = 2; // Default starting
            updated.checkInTime = new Date().toLocaleTimeString("vi-VN", {
              hour: "2-digit",
              minute: "2-digit",
            });
            updated.waiterName = "Phi Hành";
            updated.billId = `#INV-84${tableId.toString().padStart(2, "0")}`;
          }
          return updated;
        }
        return t;
      }),
    );
  };

  // Quick Action: Update Guest Count
  const updateGuestCount = (tableId, count) => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === tableId ? { ...t, guestCount: Math.max(1, count) } : t,
      ),
    );
  };

  // Quick Action: Add simple premium item
  const addQuickItem = (tableId, itemName, price) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === tableId) {
          const existing = t.orders.find((o) => o.name === itemName);
          let updatedOrders;
          if (existing) {
            updatedOrders = t.orders.map((o) =>
              o.name === itemName ? { ...o, quantity: o.quantity + 1 } : o,
            );
          } else {
            updatedOrders = [
              ...t.orders,
              {
                id: Date.now().toString(),
                name: itemName,
                quantity: 1,
                unitPrice: price,
                status: "pending",
              },
            ];
          }
          return {
            ...t,
            orders: updatedOrders,
            status: t.status === "empty" ? "waiting" : t.status,
          };
        }
        return t;
      }),
    );
  };

  const removeOrderItem = (tableId, orderId) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === tableId) {
          return {
            ...t,
            orders: t.orders.filter((o) => o.id !== orderId),
          };
        }
        return t;
      }),
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Overview */}
      <section className="bg-white rounded-xl shadow-xs border border-[#c4c7c8]/20 p-6">
        <h2 className="text-xs uppercase tracking-wider text-[#444748] font-bold mb-4">
          Trạng thái nhà hàng (Lumiere Floor Overview)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <button
            onClick={() => setSelectedStatus("Tất cả")}
            className={`p-4 rounded-lg border text-left transition-all duration-200 ${selectedStatus === "Tất cả" ? "border-[#735c00] bg-[#735c00]/5" : "border-[#c4c7c8]/20 bg-slate-50/50 hover:bg-slate-50"}`}
          >
            <div className="text-[11px] uppercase tracking-wider text-[#444748] font-medium mb-1">
              Tất cả bàn
            </div>
            <div className="text-xl font-serif font-semibold text-[#1a1c1b]">
              {totalCount}
            </div>
          </button>

          <button
            onClick={() => setSelectedStatus("empty")}
            className={`p-4 rounded-lg border text-left transition-all duration-200 ${selectedStatus === "empty" ? "border-emerald-600 bg-emerald-50/50" : "border-[#c4c7c8]/20 bg-slate-50/50 hover:bg-slate-50"}`}
          >
            <div className="text-[11px] uppercase tracking-wider text-emerald-700 font-medium mb-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Bàn
              Trống
            </div>
            <div className="text-xl font-serif font-semibold text-[#1a1c1b]">
              {emptyCount}
            </div>
          </button>

          <button
            onClick={() => setSelectedStatus("waiting")}
            className={`p-4 rounded-lg border text-left transition-all duration-200 ${selectedStatus === "waiting" ? "border-amber-600 bg-amber-50/55" : "border-[#c4c7c8]/20 bg-slate-50/50 hover:bg-slate-50"}`}
          >
            <div className="text-[11px] uppercase tracking-wider text-amber-700 font-medium mb-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />{" "}
              Chờ món
            </div>
            <div className="text-xl font-serif font-semibold text-[#1a1c1b]">
              {waitingCount}
            </div>
          </button>

          <button
            onClick={() => setSelectedStatus("served")}
            className={`p-4 rounded-lg border text-left transition-all duration-200 ${selectedStatus === "served" ? "border-indigo-600 bg-indigo-50/50" : "border-[#c4c7c8]/20 bg-slate-50/50 hover:bg-slate-50"}`}
          >
            <div className="text-[11px] uppercase tracking-wider text-indigo-700 font-medium mb-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" /> Đã
              phục vụ
            </div>
            <div className="text-xl font-serif font-semibold text-[#1a1c1b]">
              {servedCount}
            </div>
          </button>

          <button
            onClick={() => setSelectedStatus("reserved")}
            className={`p-4 rounded-lg border text-left transition-all duration-200 ${selectedStatus === "reserved" ? "border-blue-600 bg-blue-50/50" : "border-[#c4c7c8]/20 bg-slate-50/50 hover:bg-slate-50"}`}
          >
            <div className="text-[11px] uppercase tracking-wider text-blue-700 font-medium mb-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Đặt
              trước
            </div>
            <div className="text-xl font-serif font-semibold text-[#1a1c1b]">
              {reservedCount}
            </div>
          </button>

          <button
            onClick={() => setSelectedStatus("issue")}
            className={`p-4 rounded-lg border text-left transition-all duration-200 ${selectedStatus === "issue" ? "border-rose-600 bg-rose-50/50" : "border-[#c4c7c8]/20 bg-slate-50/50 hover:bg-slate-50"}`}
          >
            <div className="text-[11px] uppercase tracking-wider text-rose-700 font-medium mb-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-bounce" />{" "}
              Cần chú ý
            </div>
            <div className="text-xl font-serif font-semibold text-[#1a1c1b]">
              {issueCount}
            </div>
          </button>
        </div>
      </section>

      {/* Main Floor Layout vs Sidebar Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Grids with Area select header */}
        <div className="lg:col-span-8 bg-white rounded-xl shadow-xs border border-[#c4c7c8]/20 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#c4c7c8]/10 pb-4">
            <h3 className="font-serif text-lg font-semibold text-[#1a1c1b] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#735c00]" />
              Sơ đồ bàn nhà hàng ({filteredTables.length} bàn phù hợp)
            </h3>
            {/* Area Filters */}
            <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-lg">
              {areas.map((area) => (
                <button
                  key={area}
                  aria-label={`Bộ lọc khu vực: ${area}`}
                  onClick={() => setSelectedArea(area)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${selectedArea === area ? "bg-white text-[#735c00] shadow-2xs font-semibold" : "text-[#444748] hover:text-[#1a1c1b]"}`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Grids list */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {filteredTables.map((table) => {
              const isActive = activeTableId === table.id;
              const statusColors = {
                empty:
                  "border-slate-200 hover:border-emerald-300 text-slate-500",
                waiting:
                  "border-amber-300 bg-amber-50/20 text-amber-800 ring-2 ring-amber-500/10",
                served:
                  "border-slate-300 bg-indigo-50/10 text-indigo-900 ring-2 ring-indigo-505/10",
                reserved: "border-blue-200 bg-blue-50/10 text-blue-900",
                issue:
                  "border-rose-300 bg-rose-50/20 text-rose-900 ring-4 ring-rose-500/10 animate-pulse",
              };

              const badgeColors = {
                empty: "bg-slate-100 text-slate-600",
                waiting: "bg-amber-100 text-amber-800",
                served: "bg-indigo-100 text-indigo-800",
                reserved: "bg-blue-100 text-blue-800",
                issue: "bg-rose-100 text-rose-800",
              };

              const vietnameseStatus = {
                empty: "Bàn Trống",
                waiting: "Chờ món",
                served: "Đang ăn",
                reserved: "Đã đặt",
                issue: "Thắc mắc",
              };

              return (
                <button
                  key={table.id}
                  id={`table-card-${table.id}`}
                  onClick={() => setActiveTableId(table.id)}
                  className={`text-left p-4 rounded-xl border relative transition-all duration-200 cursor-pointer ${statusColors[table.status]} ${isActive ? "ring-2 ring-[#735c00] border-transparent shadow-md bg-[#735c00]/3" : "hover:bg-slate-50 hover:shadow-xs"}`}
                >
                  {/* Table area indicator top tag */}
                  <span className="absolute top-2.5 right-2.5 text-[9px] uppercase tracking-wider text-[#444748]/60 font-mono font-medium">
                    {table.area === "Sảnh Chính"
                      ? "SẢNH"
                      : table.area === "Khu Vực VIP"
                        ? "VIP"
                        : "TERRACE"}
                  </span>

                  <div className="font-serif text-2xl font-bold text-[#1a1c1b] mb-1.5 flex items-baseline">
                    <span>{table.number}</span>
                  </div>

                  <div className="space-y-1 mt-3">
                    <span
                      className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold ${badgeColors[table.status]}`}
                    >
                      {vietnameseStatus[table.status]}
                    </span>

                    {table.guestCount > 0 && (
                      <div className="text-[11.5px] text-[#444748] flex items-center gap-1">
                        <Users className="w-3 h-3 text-slate-400" />
                        <span>{table.guestCount} khách</span>
                      </div>
                    )}
                    {table.checkInTime && (
                      <div className="text-[11px] text-slate-500 flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>Vào {table.checkInTime}</span>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Detail Panel */}
        <div
          id="table-details-panel"
          className="lg:col-span-4 bg-white rounded-xl shadow-xs border border-[#c4c7c8]/20 p-6 space-y-6"
        >
          {activeTable ? (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-start border-b border-[#c4c7c8]/10 pb-4">
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#444748] font-bold mb-1">
                    Thông tin chi tiết
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1a1c1b]">
                    Bàn {activeTable.number}
                  </h3>
                  <p className="text-xs text-[#444748]">
                    Khu vực:{" "}
                    <span className="font-medium text-[#735c00]">
                      {activeTable.area}
                    </span>
                  </p>
                </div>

                {onOpenBill && activeTable.status !== "empty" && (
                  <button
                    onClick={() => onOpenBill(activeTable)}
                    className="px-3 py-1.5 text-xs font-semibold bg-[#735c00]/10 text-[#735c00] hover:bg-[#735c00] hover:text-white rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    Xem hoá đơn
                  </button>
                )}
              </div>

              {/* Status Selector Actions */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider text-[#444748] font-semibold">
                  Cập Nhật Trạng Thái Bàn
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => updateTableStatus(activeTable.id, "empty")}
                    className={`py-2 px-3 text-xs font-medium rounded-lg text-left inline-flex items-center gap-2 border transition-all ${activeTable.status === "empty" ? "bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Bàn
                    Trống
                  </button>
                  <button
                    onClick={() => updateTableStatus(activeTable.id, "waiting")}
                    className={`py-2 px-3 text-xs font-medium rounded-lg text-left inline-flex items-center gap-2 border transition-all ${activeTable.status === "waiting" ? "bg-amber-50 border-amber-300 text-amber-800 font-semibold" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                  >
                    <Clock className="w-4 h-4 text-amber-500" /> Chờ Phục Vụ
                  </button>
                  <button
                    onClick={() => updateTableStatus(activeTable.id, "served")}
                    className={`py-2 px-3 text-xs font-medium rounded-lg text-left inline-flex items-center gap-2 border transition-all ${activeTable.status === "served" ? "bg-indigo-50 border-indigo-300 text-indigo-800 font-semibold" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-indigo-500" /> Đã Phục
                    Vụ
                  </button>
                  <button
                    onClick={() => updateTableStatus(activeTable.id, "issue")}
                    className={`py-2 px-3 text-xs font-medium rounded-lg text-left inline-flex items-center gap-2 border transition-all ${activeTable.status === "issue" ? "bg-rose-50 border-rose-300 text-rose-800 font-semibold" : "bg-white border-[#c4c7c8]/20 text-slate-600 hover:bg-slate-50"}`}
                  >
                    <AlertCircle className="w-4 h-4 text-rose-500 animate-pulse" />{" "}
                    Thắc Mắc
                  </button>
                </div>
              </div>

              {/* Guest headcount controller */}
              {activeTable.status !== "empty" && (
                <div className="space-y-2 border-t border-[#c4c7c8]/10 pt-4">
                  <label className="block text-xs uppercase tracking-wider text-[#444748] font-semibold">
                    Số lượng khách ngồi bàn
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        updateGuestCount(
                          activeTable.id,
                          activeTable.guestCount - 1,
                        )
                      }
                      className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 font-bold active:scale-90"
                    >
                      -
                    </button>
                    <span className="font-serif text-lg font-semibold w-10 text-center">
                      {activeTable.guestCount}
                    </span>
                    <button
                      onClick={() =>
                        updateGuestCount(
                          activeTable.id,
                          activeTable.guestCount + 1,
                        )
                      }
                      className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 font-bold active:scale-90"
                    >
                      +
                    </button>
                    <span className="text-xs text-slate-400 font-mono ml-auto">
                      Bắt đầu: {activeTable.checkInTime || "Hôm nay"}
                    </span>
                  </div>
                </div>
              )}

              {/* Order quick builder list */}
              {activeTable.status !== "empty" && (
                <div className="space-y-3 border-t border-[#c4c7c8]/10 pt-4">
                  <div className="flex justify-between items-center">
                    <label className="text-xs uppercase tracking-wider text-[#444748] font-semibold">
                      Sản phẩm đã chọn ({activeTable.orders.length})
                    </label>
                    <span className="text-xs text-[#735c00] font-semibold">
                      Tổng:{" "}
                      {activeTable.orders
                        .reduce(
                          (acc, current) =>
                            acc + current.unitPrice * current.quantity,
                          0,
                        )
                        .toLocaleString("vi-VN")}
                      đ
                    </span>
                  </div>

                  {activeTable.orders.length > 0 ? (
                    <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                      {activeTable.orders.map((order) => (
                        <div
                          key={order.id}
                          className="flex justify-between items-center bg-slate-50 p-2 rounded-lg border border-slate-100 text-xs text-slate-700"
                        >
                          <div className="space-y-0.5">
                            <span className="font-medium text-[#1a1c1b]">
                              {order.name}
                            </span>
                            <div className="text-[10px] text-slate-400 font-mono">
                              {order.quantity} x{" "}
                              {order.unitPrice.toLocaleString("vi-VN")}đ
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-1 rounded-[3px] text-[9.5px] font-semibold ${order.status === "served" ? "bg-emerald-100 text-emerald-800" : order.status === "cooking" ? "bg-amber-100 text-amber-800" : "bg-slate-200 text-slate-700"}`}
                            >
                              {order.status === "served"
                                ? "Đã ra"
                                : order.status === "cooking"
                                  ? "Chế biến"
                                  : "Chờ"}
                            </span>
                            <button
                              onClick={() =>
                                removeOrderItem(activeTable.id, order.id)
                              }
                              className="text-slate-400 hover:text-red-500 p-1 rounded hover:bg-red-50 transition-colors"
                              title="Xoá món"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-xs text-slate-400 italic py-2 text-center bg-slate-50 rounded-lg">
                      Chưa gọi món nào tại bàn này. Hãy sử dụng menu chọn nhanh
                      dưới đây.
                    </div>
                  )}

                  {/* Add Quick item shortcuts */}
                  <div className="space-y-1.5 pt-1">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#444748] opacity-75">
                      Thêm nhanh Món Michelin đề xuất:
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() =>
                          addQuickItem(activeTable.id, "Bò Wellington", 900000)
                        }
                        className="py-1.5 px-2 bg-slate-50 hover:bg-[#735c00]/5 hover:border-[#735c00]/30 rounded-lg border border-slate-200 text-left text-xs space-y-0.5"
                      >
                        <div className="font-semibold text-slate-800 truncate">
                          Bò Wellington
                        </div>
                        <div className="text-[10px] text-[#735c00] font-mono">
                          900,000đ
                        </div>
                      </button>
                      <button
                        onClick={() =>
                          addQuickItem(activeTable.id, "Súp Truffle", 280000)
                        }
                        className="py-1.5 px-2 bg-slate-50 hover:bg-[#735c00]/5 hover:border-[#735c00]/30 rounded-lg border border-slate-200 text-left text-xs space-y-0.5"
                      >
                        <div className="font-semibold text-slate-800 truncate">
                          Súp Truffle
                        </div>
                        <div className="text-[10px] text-[#735c00] font-mono">
                          280,000đ
                        </div>
                      </button>
                      <button
                        onClick={() =>
                          addQuickItem(
                            activeTable.id,
                            "Thăn bò Wagyu (A5)",
                            1200000,
                          )
                        }
                        className="py-1.5 px-2 bg-slate-50 hover:bg-[#735c00]/5 hover:border-[#735c00]/30 rounded-lg border border-slate-200 text-left text-xs space-y-0.5"
                      >
                        <div className="font-semibold text-slate-800 truncate">
                          Bò Wagyu A5
                        </div>
                        <div className="text-[10px] text-[#735c00] font-mono">
                          1.2trđ
                        </div>
                      </button>
                      <button
                        onClick={() =>
                          addQuickItem(
                            activeTable.id,
                            "Chateau Margaux Rượu",
                            250000,
                          )
                        }
                        className="py-1.5 px-2 bg-slate-50 hover:bg-[#735c00]/5 hover:border-[#735c00]/30 rounded-lg border border-slate-200 text-left text-xs space-y-0.5"
                      >
                        <div className="font-semibold text-slate-800 truncate">
                          Rượu Château Ly
                        </div>
                        <div className="text-[10px] text-[#735c00] font-mono">
                          250,000đ
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 text-[#c4c7c8]/50 text-slate-400">
              <UtensilsCrossed className="w-12 h-12 mb-3 stroke-[1.25]" />
              <p className="text-sm font-medium">
                Bấm chọn một bàn cụ thể ở sơ đồ bên trái để xem thông tin chi
                tiết và thao tác quản trị.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
