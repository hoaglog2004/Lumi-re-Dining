/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Search,
  Plus,
  Warehouse,
  Inbox,
  MapPin,
  PackageCheck,
} from "lucide-react";

export default function WarehouseView({ inventory, setInventory }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [selectedStatus, setSelectedStatus] = useState("Tất cả");

  // Restock form
  const [isRestockModalOpen, setIsRestockModalOpen] = useState(false);
  const [targetItemId, setTargetItemId] = useState("");
  const [restockAmount, setRestockAmount] = useState(10);

  const categories = [
    "Tất cả",
    "Thịt tươi",
    "Nấm & Gia vị",
    "Rượu vang",
    "Hải sản",
  ];

  // Filter items
  const filteredInventory = inventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.origin.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "Tất cả" || item.category === selectedCategory;
    let matchesStatus = true;
    if (selectedStatus === "InStock") matchesStatus = item.status === "InStock";
    else if (selectedStatus === "LowStock")
      matchesStatus = item.status === "LowStock";
    else if (selectedStatus === "OutOfStock")
      matchesStatus = item.status === "OutOfStock";

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleRestockSubmit = (e) => {
    e.preventDefault();
    if (!targetItemId) return;

    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === targetItemId) {
          const nextStock = item.stock + restockAmount;
          let nextStatus = "InStock";
          if (nextStock === 0) nextStatus = "OutOfStock";
          else if (item.unit === "Kg" && nextStock < 5) nextStatus = "LowStock";
          else if (item.unit === "Gram" && nextStock < 500)
            nextStatus = "LowStock";
          else if (item.unit === "Chai" && nextStock < 3)
            nextStatus = "LowStock";
          else if (item.unit.startsWith("Hộp") && nextStock < 4)
            nextStatus = "LowStock";

          return {
            ...item,
            stock: nextStock,
            status: nextStatus,
          };
        }
        return item;
      }),
    );

    alert(
      "Nhập kho thành công! Số lượng tồn kho đã được cộng thêm vào hệ thống.",
    );
    setIsRestockModalOpen(false);
    setTargetItemId("");
  };

  return (
    <div className="space-y-6">
      {/* Overview stats */}
      <section className="bg-white rounded-xl border border-[#c4c7c8]/20 p-6">
        <h2 className="text-xs uppercase tracking-wider text-[#444748] font-bold mb-4">
          Tổng quan kho nguyên liệu cao cấp
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
            <span className="text-[11px] uppercase tracking-wider text-slate-500 block mb-1">
              Tổng sản phẩm
            </span>
            <div className="text-2xl font-serif font-bold text-[#1a1c1b]">
              {inventory.length} dòng nguyên liệu
            </div>
          </div>
          <div className="bg-emerald-50/50 p-4 rounded-lg border border-emerald-150">
            <span className="text-[11px] uppercase tracking-wider text-emerald-700 block mb-1">
              Đầy đủ hàng (In Stock)
            </span>
            <div className="text-2xl font-serif font-bold text-emerald-800">
              {inventory.filter((i) => i.status === "InStock").length} món
            </div>
          </div>
          <div className="bg-amber-50/50 p-4 rounded-lg border border-amber-150">
            <span className="text-[11px] uppercase tracking-wider text-amber-700 block mb-1">
              Báo động sắp hết (Low Stock)
            </span>
            <div className="text-2xl font-serif font-bold text-amber-800">
              {inventory.filter((i) => i.status === "LowStock").length} món
            </div>
          </div>
          <div className="bg-rose-50/50 p-4 rounded-lg border border-rose-150">
            <span className="text-[11px] uppercase tracking-wider text-rose-700 block mb-1">
              Đã hết hàng (Out of stock)
            </span>
            <div className="text-2xl font-serif font-bold text-rose-800">
              {inventory.filter((i) => i.status === "OutOfStock").length} món
            </div>
          </div>
        </div>
      </section>

      {/* Main Stock Table */}
      <div className="bg-white rounded-xl border border-[#c4c7c8]/20 p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#c4c7c8]/10 pb-4">
          <h3 className="font-serif text-lg font-semibold text-[#1a1c1b] flex items-center gap-2">
            <Warehouse className="w-5 h-5 text-[#735c00]" />
            Số dư tồn kho nguyên liệu michelin
          </h3>

          <button
            onClick={() => {
              if (inventory.length > 0) {
                setTargetItemId(inventory[0].id);
                setIsRestockModalOpen(true);
              }
            }}
            className="px-4 h-10 bg-[#735c00] hover:bg-[#574500] text-white text-xs font-semibold uppercase tracking-wider rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Bổ sung nguyên liệu (Restock)
          </button>
        </div>

        {/* Toolbar filter, search */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#c4c7c8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên nguyên liệu hoặc vùng xuất xứ..."
              className="w-full h-10 pl-10 pr-4 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs placeholder-[#c4c7c8]/85 text-[#1a1c1b] focus:ring-0 input-gold-focus"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-10 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs text-[#1a1c1b] focus:ring-0 input-gold-focus cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                Nhóm: {c}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              onClick={() => setSelectedStatus("Tất cả")}
              className={`flex-1 text-[11px] font-medium py-1 rounded-md ${selectedStatus === "Tất cả" ? "bg-white text-[#735c00] shadow-2xs font-bold" : "text-[#444748]"}`}
            >
              Tất cả
            </button>
            <button
              onClick={() => setSelectedStatus("InStock")}
              className={`flex-1 text-[11px] font-medium py-1 rounded-md ${selectedStatus === "InStock" ? "bg-white text-[#735c00] shadow-2xs font-bold" : "text-[#444748]"}`}
            >
              Sẵn hàng
            </button>
            <button
              onClick={() => setSelectedStatus("LowStock")}
              className={`flex-1 text-[11px] font-medium py-1 rounded-md ${selectedStatus === "LowStock" ? "bg-white text-[#735c00] shadow-2xs font-bold" : "text-[#444748]"}`}
            >
              Cảnh báo thâm hụt
            </button>
          </div>
        </div>

        {/* Inventory grid sheet details */}
        {filteredInventory.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-1">
            {filteredInventory.map((item) => {
              const statusLabel = {
                InStock: "Sẵn có trong kho",
                LowStock: "Sắp hết hàng",
                OutOfStock: "Hết hàng hoàn toàn",
              };

              const badgeColors = {
                InStock: "bg-emerald-50 text-emerald-800 border-emerald-100",
                LowStock:
                  "bg-amber-50 text-amber-800 border-amber-100 animate-pulse",
                OutOfStock:
                  "bg-rose-50 text-rose-800 border-rose-100 font-bold",
              };

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200/60 p-4 hover:shadow-md transition-all duration-300 relative flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Item Image with referrer policy constraints explicitly styled */}
                    <div className="aspect-video w-full rounded-lg overflow-hidden bg-slate-100 border relative group">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          // Fallback fine placeholder if premium source crashes
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=80";
                        }}
                      />

                      <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[9px] font-mono font-medium tracking-wide bg-black/60 text-white uppercase">
                        {item.category}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-serif text-sm font-semibold text-slate-900 leading-tight">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" /> Vùng
                        gốc: {item.origin}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-slate-100 pt-3">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs text-slate-500 font-mono">
                        Tồn hiện tại:
                      </span>
                      <span className="text-sm font-bold font-mono text-[#1a1c1b]">
                        {item.stock} {item.unit}
                      </span>
                    </div>

                    <div
                      className={`p-1.5 border rounded text-[10px] text-center font-medium uppercase tracking-wide ${badgeColors[item.status]}`}
                    >
                      {statusLabel[item.status]}
                    </div>

                    {/* Restock shortcut button inside card */}
                    <button
                      onClick={() => {
                        setTargetItemId(item.id);
                        setIsRestockModalOpen(true);
                      }}
                      className="w-full py-1 text-[10.5px] font-bold text-[#735c00] hover:bg-[#735c00]/5 hover:underline border border-[#735c00]/15 rounded-md transition-colors cursor-pointer uppercase tracking-tight"
                    >
                      Nhập thêm nguyên liệu
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-20 text-center text-slate-400 font-medium">
            <Inbox className="w-12 h-12 text-slate-300 mx-auto mb-2" />
            <p className="text-sm">
              Không tìm thấy nguyên phẩm thích hợp với bộ lọc tìm kiếm.
            </p>
          </div>
        )}
      </div>

      {/* Restock dynamic overlay simulated block */}
      {isRestockModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-sm w-full p-6 space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#1a1c1b] border-b pb-2 flex items-center gap-1.5">
              <PackageCheck className="w-5 h-5 text-[#735c00]" /> Nhập Kho Hoả
              Tốc
            </h4>

            <form onSubmit={handleRestockSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">
                  Chọn nguyên liệu
                </label>
                <select
                  value={targetItemId}
                  onChange={(e) => setTargetItemId(e.target.value)}
                  className="w-full h-10 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-xs text-[#1a1c1b] focus:ring-0 input-gold-focus"
                >
                  {inventory.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} ({item.stock} {item.unit} hiện tại)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">
                  Số lượng nạp thêm
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={restockAmount}
                    onChange={(e) =>
                      setRestockAmount(Math.max(1, parseFloat(e.target.value)))
                    }
                    className="w-full h-10 px-3 bg-slate-50 border border-[#c4c7c8]/30 rounded-lg text-sm text-[#1a1c1b] focus:ring-0 input-gold-focus"
                    min="1"
                    required
                  />

                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-slate-400">
                    {inventory.find((i) => i.id === targetItemId)?.unit ||
                      "Hộp"}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsRestockModalOpen(false);
                    setTargetItemId("");
                  }}
                  className="flex-1 py-2 text-xs font-semibold border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500 cursor-pointer"
                >
                  Huỷ bỏ
                </button>
                <button
                  type="submit"
                  className="flex-1 py-12 bg-[#735c00] hover:bg-[#574500] text-white text-xs font-semibold uppercase tracking-wider rounded-lg flex items-center justify-center cursor-pointer h-10"
                >
                  Xác nhận nạp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
