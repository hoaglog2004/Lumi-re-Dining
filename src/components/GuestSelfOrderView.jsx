/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  ChefHat,
  ShoppingCart,
  Plus,
  Minus,
  Utensils,
  CheckCircle2,
  Clock,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

const MENU_ITEMS = [
  {
    id: "m-1",
    name: "Thăn Nội Bò Wagyu (A5)",
    description:
      "Bò nhập khẩu chính ngạch từ Kagoshima, vân mỡ cẩm thạch hoàn hảo, áp chảo chín vừa ăn kèm sốt nấm Truffle đen thượng hạng.",
    price: 1200000,
    category: "main",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80",
    isPopular: true,
  },
  {
    id: "m-2",
    name: "Bò Wellington Thượng Hạng",
    description:
      "Thịt thăn bò gói trong bột ngàn dớp bơ Pháp thơm lừng, nhân nấm truffle xay mịn kết hợp gan ngỗng béo bùi và lá prosciutto thơm giòn.",
    price: 900000,
    category: "main",
    image:
      "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=500&q=80",
    isPopular: true,
  },
  {
    id: "m-3",
    name: "Tôm Hùm Đại Tây Dương Nướng Bơ Tỏi",
    description:
      "Tôm hùm nguyên con đánh bắt hoang dã, thịt dai ngọt đậm đà nướng đẫm sốt bơ tỏi thảo mộc, trang trí cỏ thơm.",
    price: 1800000,
    category: "main",
    image:
      "https://images.unsplash.com/photo-1559742811-824289528580?w=500&q=80",
  },
  {
    id: "m-4",
    name: "Cá Hồi Đại Tây Dương Áp Chảo",
    description:
      "Cá hồi phi lê da giòn rụm bên ngoài mọng nước bên trong, rưới sốt bơ chanh dây chua ngọt tinh tế.",
    price: 650000,
    category: "main",
    image:
      "https://images.unsplash.com/photo-1485962398640-86cc69747659?w=500&q=80",
  },
  {
    id: "m-5",
    name: "Ức Vịt Pháp Áp Chảo Sốt Cam Quế",
    description:
      "Ức vịt hảo hạng Pháp tẩm ướp cùng hương thảo thơm lừng, rưới sốt cam ngọt nhẹ kết hợp quế hồi ấm nồng.",
    price: 425000,
    category: "main",
    image:
      "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=500&q=80",
  },
  {
    id: "m-6",
    name: "Súp Nấm Truffle Đen Alba",
    description:
      "Súp kem nhuyễn mịn thơm béo ngậy nấu từ nấm truffle đen quý hiếm và kem sữa Pháp thượng hạng.",
    price: 280000,
    category: "appetizer",
    image:
      "https://images.unsplash.com/photo-1547592165-e1d17fed6005?w=500&q=80",
    isPopular: true,
  },
  {
    id: "m-7",
    name: "Súp Bào Ngư Thượng Hạng",
    description:
      "Bào Ngư vi cá mập hầm nhiều giờ cùng nhân sâm khô Hàn Quốc và nước cốt xương gà hầm thanh tú ngọt lịm.",
    price: 450000,
    category: "appetizer",
    image:
      "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=500&q=80",
  },
  {
    id: "m-8",
    name: "Salad Cá Hồi Xông Khói Nauy",
    description:
      "Lá ngải cứu non, bơ chín cắt hạt lựu, cá ngừ ngâm, cá hồi lát xông khói kết hợp dầu giấm đỏ hữu cơ cao cấp.",
    price: 350000,
    category: "appetizer",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80",
  },
  {
    id: "m-9",
    name: "Ly Vang Đỏ Château Margaux 2015",
    description:
      "Dòng vang đỏ cao cấp từ vùng Bordeaux Pháp, đậm vị trái cây chín đỏ chín mọng đọng lại dư vị dâu mật tinh khôi.",
    price: 250000,
    category: "drink",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&q=80",
    isPopular: true,
  },
  {
    id: "m-10",
    name: "Nước Khoáng Có Gas Perrier (750ml)",
    description:
      "Nước khoáng thiên nhiên đóng chai trực tiếp tại nguồn Vergèze, Pháp, hỗ trợ thanh vị hoàn mỹ trước các món chính.",
    price: 90000,
    category: "drink",
    image:
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80",
  },
  {
    id: "m-11",
    name: "Cocktail Lumière Signature Royal",
    description:
      "Bản hòa tấu độc quyền của rượu Gin ngâm hoa đậu biếc, hương thảo, nước tonic cao cấp và chút vàng lá 24k dát mỏng lấp lánh.",
    price: 180000,
    category: "drink",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80",
  },
];

export default function GuestSelfOrderView({
  tables,
  setTables,
  initialTableId,
}) {
  // Simulator Table context
  const [selectedTableId, setSelectedTableId] = useState(initialTableId || 3); // Default simulations on Table 3
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState(2);
  const [isCheckInDone, setIsCheckInDone] = useState(false);

  // Sync when initialTableId changes from parent actions
  useEffect(() => {
    if (initialTableId) {
      setSelectedTableId(initialTableId);
    }
  }, [initialTableId]);

  // Active Category filter
  const [category, setCategory] = useState("all");

  // Cart Engine local state inside customer viewport
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [noteInputs, setNoteInputs] = useState({});

  // Success Confirmation State for real tactile feedback
  const [lastSubmittedOrders, setLastSubmittedOrders] = useState([]);
  const [showOrderSuccessDialog, setShowOrderSuccessDialog] = useState(false);

  const matchedTable =
    tables.find((t) => t.id === selectedTableId) || tables[0];

  // Auto detect if the selected table is occupied or empty
  useEffect(() => {
    if (matchedTable.status !== "empty") {
      setIsCheckInDone(true);
      setGuestCount(matchedTable.guestCount);
    } else {
      setIsCheckInDone(false);
    }
  }, [selectedTableId, matchedTable.status, matchedTable.guestCount]);

  // Handle adding item inside customer local cart
  const handleAddToCart = (item) => {
    const itemNote = noteInputs[item.id] || "";
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.menuItem.id === item.id
            ? { ...c, quantity: c.quantity + 1, note: itemNote || c.note }
            : c,
        );
      }
      return [...prev, { menuItem: item, quantity: 1, note: itemNote }];
    });
    // Shake indicator or show notification
    setNoteInputs((prev) => ({ ...prev, [item.id]: "" }));
  };

  const handleUpdateCartQuantity = (id, delta) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.menuItem.id === id) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const handleUpdateCartNote = (id, text) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.menuItem.id === id) {
          return { ...item, note: text };
        }
        return item;
      }),
    );
  };

  // Perform virtual check in if table is completely vacant
  const handleVirtualCheckIn = (e) => {
    e.preventDefault();
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === selectedTableId) {
          return {
            ...t,
            status: "waiting",
            guestCount: guestCount,
            checkInTime: new Date().toLocaleTimeString("vi-VN", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            waiterName: "Hệ thống tự gọi món",
            orders: [],
          };
        }
        return t;
      }),
    );
    setIsCheckInDone(true);
  };

  // Dispatch items immediately to store and cooking KDS screen
  const handleSubmitGuestOrder = () => {
    if (cart.length === 0) return;

    // Build the list of OrderItem entries matching the restaurant schema
    const newOrderObjects = cart.map((cartItem) => ({
      id: `guest-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: cartItem.menuItem.name,
      quantity: cartItem.quantity,
      unitPrice: cartItem.menuItem.price,
      note: cartItem.note.trim() || undefined,
      status: "pending", // Sent as pending to the kitchen
    }));

    // Immediatelly append to global tables state
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === selectedTableId) {
          const combinedOrders = [...t.orders, ...newOrderObjects];
          // Ensure table status transitions back to working
          let currentStatus = t.status;
          if (currentStatus === "empty" || currentStatus === "reserved") {
            currentStatus = "waiting";
          }
          return {
            ...t,
            status: currentStatus,
            orders: combinedOrders,
          };
        }
        return t;
      }),
    );

    // Save history to show local client success modal
    setLastSubmittedOrders(newOrderObjects);
    setShowOrderSuccessDialog(true);
    setCart([]); // Clean cart
    setIsCartOpen(false);
  };

  const filteredMenu =
    category === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === category);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0,
  );
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      id="guest-ordering-portal"
      className="bg-[#111413] text-[#f1f3f2] p-2 md:p-6 rounded-2xl border border-amber-950/40 relative min-h-[85vh] flex flex-col justify-between"
    >
      {/* Simulation Header with Table Selector */}
      <div className="bg-[#1b201e] rounded-xl p-4 border border-emerald-950/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#735c00] text-white flex items-center justify-center rounded-xl font-bold font-serif shadow-xs">
            {matchedTable.number}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-[#735c00]/30 text-yellow-300 px-2 py-0.5 rounded-full font-mono font-bold">
                MODE: QR CODE SCAN
              </span>
              <span
                className={`w-2 h-2 rounded-full ${matchedTable.status === "empty" ? "bg-slate-400" : "bg-emerald-500"}`}
              />
            </div>
            <h3 className="font-serif text-base font-bold text-white">
              Bàn ăn {matchedTable.number} ({matchedTable.area})
            </h3>
          </div>
        </div>

        {/* Dynamic simulator switcher so test user can pretend they scanned other QR stickers */}
        <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-lg border border-slate-700/30 w-full md:w-auto">
          <span className="text-xs text-slate-400 font-medium shrink-0 pl-1">
            Mô phỏng quét bàn khác:
          </span>
          <select
            value={selectedTableId}
            onChange={(e) => setSelectedTableId(Number(e.target.value))}
            className="bg-[#242b28] border-0 text-amber-200 text-xs font-mono font-bold rounded px-2.5 py-1 focus:ring-1 focus:ring-[#735c00] outline-hidden cursor-pointer"
          >
            {tables.map((t) => (
              <option key={t.id} value={t.id}>
                Bàn {t.number} - {t.area} (
                {t.status === "empty" ? "Đang Trống" : "Đang Gọi Món"})
              </option>
            ))}
          </select>
        </div>
      </div>

      {!isCheckInDone ? (
        /* Virtual Setup Checkin Gate if table was empty */
        <div className="max-w-md mx-auto my-12 text-center bg-[#1b201e] px-8 py-10 rounded-2xl border border-amber-950/20 shadow-xl space-y-6">
          <div className="w-12 h-12 bg-amber-500/10 text-amber-400 rounded-full flex items-center justify-center mx-auto">
            <Utensils className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-serif font-bold text-[#f1f3f2]">
              Bắt Đầu Trải Nghiệm Ẩm Thực
            </h2>
            <p className="text-xs text-slate-400">
              Vui lòng cung cấp số lượng thực khách để khởi tạo thực đơn số dán
              bàn.
            </p>
          </div>

          <form onSubmit={handleVirtualCheckIn} className="space-y-5 text-left">
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 font-mono">
                Tên nhóm / Tên của bạn (Tùy chọn)
              </label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Ví dụ: Anh Quân VIP"
                className="w-full bg-[#111413] border border-slate-700/50 rounded-lg h-11 px-3 text-xs text-white focus:ring-1 focus:ring-amber-500/50 focus:border-amber-500/50 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 font-mono">
                Số vị khách đang cùng dùng tiệc
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {[1, 2, 4, 6, 8].map((n) => (
                  <button
                    type="button"
                    key={n}
                    onClick={() => setGuestCount(n)}
                    className={`h-9 border text-xs font-mono font-bold rounded ${guestCount === n ? "bg-[#735c00] text-white border-yellow-400" : "bg-[#111413] border-slate-700/50 text-slate-400 hover:text-white"}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#735c00] text-xs uppercase tracking-widest text-white font-bold rounded-lg hover:bg-amber-600 transition-colors shadow-lg active:scale-95 flex items-center justify-center gap-2"
            >
              Xem thực đơn &amp; Gọi món ngay <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        /* Real Fine-dining Digital Menu Platform */
        <div className="flex-1 mt-6 flex flex-col lg:flex-row gap-6 relative">
          {/* Menu Sections List */}
          <div className="flex-1 space-y-6">
            {/* Horizontal Categories Row */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800/60">
              <button
                onClick={() => setCategory("all")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg shrink-0 cursor-pointer transition-colors ${category === "all" ? "bg-amber-500/10 text-amber-300 border border-amber-500/30" : "text-slate-400 hover:bg-slate-800/40"}`}
              >
                🍴 Thực Đơn Toàn Bộ
              </button>
              <button
                onClick={() => setCategory("appetizer")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg shrink-0 cursor-pointer transition-colors ${category === "appetizer" ? "bg-amber-500/10 text-amber-300 border border-amber-500/30" : "text-slate-400 hover:bg-slate-800/40"}`}
              >
                🍲 Khai Vị & Súp
              </button>
              <button
                onClick={() => setCategory("main")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg shrink-0 cursor-pointer transition-colors ${category === "main" ? "bg-amber-500/10 text-amber-300 border border-amber-500/30" : "text-slate-400 hover:bg-slate-800/40"}`}
              >
                🥩 Món Chính Đặc Biệt
              </button>
              <button
                onClick={() => setCategory("drink")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg shrink-0 cursor-pointer transition-colors ${category === "drink" ? "bg-amber-500/10 text-amber-300 border border-amber-500/30" : "text-slate-400 hover:bg-slate-800/40"}`}
              >
                🍷 Vang Pháp & Đồ Uống
              </button>
            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMenu.map((item) => {
                const quantityInCart =
                  cart.find((c) => c.menuItem.id === item.id)?.quantity || 0;
                return (
                  <div
                    key={item.id}
                    className="bg-[#1b201e]/80 border border-slate-800/50 rounded-xl overflow-hidden flex flex-col justify-between hover:border-amber-900/40 transition-colors"
                  >
                    <div className="flex gap-3.5 p-3">
                      {/* Image Frame */}
                      <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-slate-900 relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />

                        {item.isPopular && (
                          <div className="absolute top-1.5 left-1.5 bg-rose-600 text-[8.5px] uppercase font-bold text-white px-1.5 py-0.5 rounded flex items-center gap-0.5 font-mono shadow-xs">
                            <Sparkles className="w-2.5 h-2.5 text-yellow-300" />{" "}
                            Best
                          </div>
                        )}
                      </div>

                      {/* Content Frame */}
                      <div className="flex-1 space-y-1">
                        <h4 className="font-serif font-bold text-[#f1f3f2] text-xs leading-snug md:text-sm">
                          {item.name}
                        </h4>
                        <p className="text-[10px] text-slate-400 line-clamp-2 pr-1 italic select-none">
                          {item.description}
                        </p>
                        <div className="pt-1.5">
                          <span className="text-amber-400 text-xs md:text-sm font-semibold font-mono">
                            {item.price.toLocaleString("vi-VN")}đ
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Footer note + add state */}
                    <div className="border-t border-slate-800/50 px-3 py-2 flex items-center justify-between gap-2.5 bg-black/20">
                      {/* Quiet custom client note input per plate */}
                      <div className="flex-1">
                        <input
                          type="text"
                          value={noteInputs[item.id] || ""}
                          onChange={(e) =>
                            setNoteInputs((prev) => ({
                              ...prev,
                              [item.id]: e.target.value,
                            }))
                          }
                          placeholder="Ghi chú món ăn (VD: chín vừa, ít đá...)"
                          className="w-full bg-[#111413] border-none text-[10px] text-amber-200/90 h-7 rounded px-2.5 placeholder-slate-500 focus:ring-0 focus:border-none outline-hidden font-mono"
                        />
                      </div>

                      <button
                        onClick={() => handleAddToCart(item)}
                        className="h-8 px-3 bg-[#735c00]/60 hover:bg-[#735c00] text-white text-[11px] font-bold rounded-md transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Thêm</span>
                        {quantityInCart > 0 && (
                          <span className="ml-1 bg-white text-[#735c00] rounded-full w-4 h-4 flex items-center justify-center font-mono font-bold text-[9px]">
                            {quantityInCart}
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right sidebar for ordered foods track and real-time cooking sync */}
          <div className="w-full lg:w-72 bg-[#1b201e]/60 rounded-xl border border-slate-800/40 p-4 shrink-0 flex flex-col justify-between self-start">
            <div className="space-y-4">
              <div className="border-b border-slate-800/60 pb-3 flex items-center justify-between">
                <span className="text-xs uppercase font-bold tracking-widest text-[#735c00] font-mono flex items-center gap-1.5">
                  <ChefHat className="w-4 h-4 text-emerald-400" /> Trạng thái
                  món ăn
                </span>
                <span className="text-[10px] bg-emerald-950/40 text-emerald-300 px-2 py-0.5 rounded font-mono">
                  Live Sync
                </span>
              </div>

              {matchedTable.orders.length === 0 ? (
                <div className="text-center py-10 space-y-2 select-none">
                  <div className="w-10 h-10 bg-slate-900 border border-slate-800 flex items-center justify-center rounded-full text-slate-500 mx-auto">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-slate-400 font-medium">
                    Bàn trống, chưa gọi món
                  </p>
                  <p className="text-[10px] text-slate-500 px-4">
                    Hãy kích hoạt hoặc thêm món từ thực đơn bên trái để gửi tới
                    quầy bếp.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1">
                  {matchedTable.orders.map((or) => {
                    return (
                      <div
                        key={or.id}
                        className="p-2.5 bg-black/25 rounded-lg border border-slate-800/40 flex items-center justify-between gap-1"
                      >
                        <div className="space-y-0.5 min-w-0 flex-1">
                          <p className="text-xs font-bold text-white leading-tight truncate">
                            {or.name}
                          </p>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] font-mono text-slate-400">
                              SL: {or.quantity}
                            </span>
                            {or.note && (
                              <span
                                className="text-[9px] bg-slate-800 text-amber-200 px-1 py-0.5 rounded font-mono italic max-w-[120px] truncate"
                                title={or.note}
                              >
                                *{or.note}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Culinary Live state icon indicator */}
                        <div className="shrink-0 pl-1.5">
                          {or.status === "pending" && (
                            <span className="text-[8.5px] bg-amber-500/10 text-amber-400 px-1.5 py-1 rounded inline-flex items-center gap-1 font-mono font-bold border border-amber-500/20">
                              <Clock className="w-2.5 h-2.5 animate-spin" /> Chờ
                              duyệt
                            </span>
                          )}
                          {or.status === "cooking" && (
                            <span className="text-[8.5px] bg-[#735c00]/30 text-yellow-300 px-1.5 py-1 rounded inline-flex items-center gap-1 font-mono font-bold border border-[#735c00]/30">
                              <ChefHat className="w-2.5 h-2.5 animate-bounce" />{" "}
                              Đang chế biến
                            </span>
                          )}
                          {or.status === "served" && (
                            <span className="text-[8.5px] bg-emerald-950/40 text-emerald-400 px-1.5 py-1 rounded inline-flex items-center gap-1 font-mono font-bold border border-emerald-500/20">
                              <CheckCircle2 className="w-2.5 h-2.5" /> Bản ăn đã
                              lên
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick action: simulate service calls */}
            <div className="pt-4 border-t border-slate-800/60 mt-4">
              <button
                onClick={() => {
                  alert(
                    "Đã gửi yêu cầu gọi nhân viên phục vụ tới bàn này. Chúng tôi sẽ hỗ trợ quý khách ngay lập tức!",
                  );
                }}
                className="w-full h-9 bg-slate-900 hover:bg-slate-850 text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>🔔 Gọi Nhân Viên Trực Bàn</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Floating Cart Bar at bottom base of viewport screen */}
      {cartItemCount > 0 && (
        <div className="sticky bottom-0 left-0 right-0 py-3.5 px-4 bg-linear-to-r from-emerald-950 via-[#1b201e] to-stone-900 border border-emerald-900/60 rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.8)] mt-6 flex items-center justify-between gap-4 animate-fade-in z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-10 h-10 bg-amber-500 text-black flex items-center justify-center rounded-lg relative hover:brightness-110 shadow-md cursor-pointer shrink-0"
            >
              <ShoppingCart className="w-5 h-5 stroke-[2]" />
              <span className="absolute -top-1.5 -right-1.5 bg-rose-600 text-white font-mono text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartItemCount}
              </span>
            </button>
            <div>
              <p className="text-[10px] text-slate-400 font-mono">
                Tạm tính giỏ hàng dán QR
              </p>
              <p className="text-[13px] md:text-sm font-bold text-yellow-300 font-mono">
                {cartTotal.toLocaleString("vi-VN")}đ
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCartOpen(true)}
              className="px-4 h-10 text-xs bg-slate-800 text-slate-200 font-bold rounded-lg hover:bg-slate-700 transition-colors"
            >
              Xem giỏ
            </button>
            <button
              onClick={handleSubmitGuestOrder}
              className="px-5 h-10 bg-[#735c00] hover:bg-amber-600 text-white text-xs font-bold rounded-lg transition-colors shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              Gửi Bếp <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Bottom info footer */}
      <div className="pt-6 border-t border-slate-900 mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-slate-500 text-center select-none font-mono">
        <p className="flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#735c00]" />
          <span>Được kết nối an toàn với Lumière Master POS System v4.1</span>
        </p>
        <p>Phiên bản gọi món dán bàn michelin 2026. Mọi quyền được bảo hộ.</p>
      </div>

      {/* Cart Drawer Backside Overlay Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-2xs z-50 flex items-center justify-center p-4">
          <div className="bg-[#1b201e] border border-amber-950/30 rounded-2xl w-full max-w-lg overflow-hidden flex flex-col justify-between max-h-[85vh] text-[#f1f3f2] shadow-2xl animate-fade-in">
            {/* Header */}
            <div className="p-4 bg-black/30 border-b border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-amber-400" />
                <h3 className="font-serif font-bold text-sm text-white">
                  Giỏ Hàng Tự Chọn Bàn {matchedTable.number}
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-8 h-8 rounded-full border border-slate-700 text-slate-400 hover:text-white flex items-center justify-center font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {/* List scroll wrapper */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {cart.map((cartItem) => (
                <div
                  key={cartItem.menuItem.id}
                  className="p-3 bg-black/20 rounded-xl border border-slate-800/60 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <h5 className="text-xs font-bold text-white truncate">
                      {cartItem.menuItem.name}
                    </h5>
                    <p className="text-[11px] text-amber-400 font-mono">
                      {(
                        cartItem.menuItem.price * cartItem.quantity
                      ).toLocaleString("vi-VN")}
                      đ
                    </p>

                    {/* Compact editable note input */}
                    <div className="pt-1.5">
                      <input
                        type="text"
                        value={cartItem.note}
                        onChange={(e) =>
                          handleUpdateCartNote(
                            cartItem.menuItem.id,
                            e.target.value,
                          )
                        }
                        placeholder="Thêm ghi chú riêng cho món này..."
                        className="w-full bg-[#111413] border-none text-[9.5px] text-amber-200/80 h-7 rounded px-2 placeholder-slate-600 focus:ring-0 outline-hidden font-mono"
                      />
                    </div>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center gap-2.5 shrink-0 bg-[#111413] p-1.5 rounded-lg border border-slate-800">
                    <button
                      onClick={() =>
                        handleUpdateCartQuantity(cartItem.menuItem.id, -1)
                      }
                      className="w-6 h-6 bg-slate-800 hover:bg-slate-750 text-white rounded flex items-center justify-center"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-mono font-bold text-white w-4 text-center">
                      {cartItem.quantity}
                    </span>
                    <button
                      onClick={() =>
                        handleUpdateCartQuantity(cartItem.menuItem.id, 1)
                      }
                      className="w-6 h-6 bg-slate-800 hover:bg-slate-750 text-white rounded flex items-center justify-center"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Confirm Submit actions */}
            <div className="p-4 bg-black/40 border-t border-slate-800/80 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Tổng thanh toán dự tính:</span>
                <span className="text-sm font-bold text-amber-400">
                  {cartTotal.toLocaleString("vi-VN")}đ
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-750 text-xs font-bold text-slate-350 rounded-lg transition-colors cursor-pointer"
                >
                  Quay Lại Chọn Thêm Món
                </button>
                <button
                  type="button"
                  onClick={handleSubmitGuestOrder}
                  className="flex-1 py-2.5 bg-[#735c00] hover:bg-amber-600 text-xs font-bold text-white rounded-lg transition-colors shadow-lg cursor-pointer"
                >
                  Xác Nhận Gửi Bếp ✔
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Notification dialog */}
      {showOrderSuccessDialog && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-[#1b201e] border border-emerald-900 rounded-2xl w-full max-w-md p-6 text-center space-y-5 animate-fade-in shadow-2xl">
            <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
              <Utensils className="w-7 h-7" />
            </div>

            <div className="space-y-1.5">
              <h4 className="font-serif text-lg font-bold text-white">
                Gửi Đơn Hành Thành Công!
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Các món ăn của bàn {matchedTable.number} đã được truyền trực
                tiếp đến màn hình kiểm soát bếp KDS của các đầu bếp.
              </p>
            </div>

            {/* Tiny list of sent plate names */}
            <div className="bg-black/25 rounded-lg border border-slate-800 p-3 text-left space-y-1.5">
              <span className="text-[9px] uppercase font-mono tracking-widest text-[#735c00] font-bold">
                Danh sách món vừa gọi
              </span>
              {lastSubmittedOrders.map((orderedObj) => (
                <div
                  key={orderedObj.id}
                  className="flex items-center justify-between text-xs text-slate-300"
                >
                  <span className="truncate pr-4">• {orderedObj.name}</span>
                  <span className="font-mono font-bold text-amber-400 shrink-0">
                    x{orderedObj.quantity}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowOrderSuccessDialog(false)}
              className="w-full py-2.5 bg-[#735c00] hover:bg-amber-600 text-xs font-bold text-white rounded-lg transition-colors cursor-pointer"
            >
              Tiếp Tục Theo Dõi Trực Quan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
