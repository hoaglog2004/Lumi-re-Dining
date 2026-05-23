/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  initialTables,
  initialInventory,
  initialReservations,
  initialRevenueStats,
} from "./types";
import { tableService } from "./services/tableService";
import { inventoryService } from "./services/inventoryService";
import { reservationService } from "./services/reservationService";

// Import 10 modules modular files cleanly
import LoginView from "./components/LoginView";
import ServerDashboardView from "./components/ServerDashboardView";
import CashierTerminalView from "./components/CashierTerminalView";
import WelcomeGuestView from "./components/WelcomeGuestView";
import VoucherReceiptView from "./components/VoucherReceiptView";
import WarehouseView from "./components/WarehouseView";
import ReservationsView from "./components/ReservationsView";
import TableQRManagerView from "./components/TableQRManagerView";
import RevenueReportView from "./components/RevenueReportView";
import KitchenDisplaySystemView from "./components/KitchenDisplaySystemView";
import GuestSelfOrderView from "./components/GuestSelfOrderView";

import {
  LayoutGrid,
  Receipt,
  ChefHat,
  Warehouse,
  CalendarRange,
  QrCode,
  Printer,
  BarChart3,
  ShieldCheck,
  Users,
  LogOut,
  ChevronRight,
  Menu,
  Clock,
  LogIn,
  Sparkles,
} from "lucide-react";

export default function App() {
  const [loading, setLoading] = useState(true);

  // Shared persistent state engines
  const [tables, setTables] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [reservations, setReservations] = useState([]);

  // Fetch initial data asynchronously from API services
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [tablesData, inventoryData, reservationsData] = await Promise.all([
          tableService.getAll(),
          inventoryService.getAll(),
          reservationService.getAll(),
        ]);
        setTables(tablesData);
        setInventory(inventoryData);
        setReservations(reservationsData);
      } catch (err) {
        console.error("Failed to load initial data from services:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Save changes to API services
  useEffect(() => {
    if (loading) return;
    tableService.saveAll(tables).catch(err => console.error("Error saving tables:", err));
  }, [tables, loading]);

  useEffect(() => {
    if (loading) return;
    inventoryService.saveAll(inventory).catch(err => console.error("Error saving inventory:", err));
  }, [inventory, loading]);

  useEffect(() => {
    if (loading) return;
    reservationService.saveAll(reservations).catch(err => console.error("Error saving reservations:", err));
  }, [reservations, loading]);

  const [toast, setToast] = useState(null);

  // View state tracking
  const [activeView, setActiveView] = useState(() => {
    return localStorage.getItem("lumiere_session") ? "tables" : "login";
  });
  // Login Session state
  const [userSession, setUserSession] = useState(() => {
    return localStorage.getItem("lumiere_session") || null;
  });

  // Allowed Views checking based on specific business roles
  const getAllowedViews = (email) => {
    if (!email) return ["login"];
    const cleanEmail = email.toLowerCase();
    if (cleanEmail.includes("admin")) {
      return [
        "tables",
        "pos",
        "kds",
        "warehouse",
        "reservations",
        "welcome-guest",
        "guest-order",
        "qr-manager",
        "receipt",
        "revenue",
        "login",
      ];
    }
    if (
      cleanEmail.includes("nguyenvan") ||
      cleanEmail.includes("nhanvien") ||
      cleanEmail.includes("phucvu") ||
      cleanEmail.includes("server") ||
      cleanEmail.includes("waiter")
    ) {
      return [
        "tables",
        "reservations",
        "welcome-guest",
        "guest-order",
        "login",
      ];
    }
    if (
      cleanEmail.includes("bep") ||
      cleanEmail.includes("chef") ||
      cleanEmail.includes("kitchen")
    ) {
      return ["kds", "warehouse", "login"];
    }
    if (
      cleanEmail.includes("thu.ngan") ||
      cleanEmail.includes("cashier") ||
      cleanEmail.includes("ketoan") ||
      cleanEmail.includes("thungan")
    ) {
      return ["tables", "pos", "receipt", "login"];
    }
    if (
      cleanEmail.includes("khach") ||
      cleanEmail.includes("guest") ||
      cleanEmail.includes("customer")
    ) {
      return ["guest-order", "login"];
    }
    return [
      "tables",
      "pos",
      "kds",
      "warehouse",
      "reservations",
      "welcome-guest",
      "guest-order",
      "qr-manager",
      "receipt",
      "revenue",
      "login",
    ];
  };

  // Human-readable role tags
  const getRoleLabel = (email) => {
    if (!email) return "Khách Vãng Lai";
    const cleanEmail = email.toLowerCase();
    if (cleanEmail.includes("admin")) return "Ban Quản Lý | Điều Hành";
    if (
      cleanEmail.includes("nguyenvan") ||
      cleanEmail.includes("nhanvien") ||
      cleanEmail.includes("phucvu") ||
      cleanEmail.includes("server") ||
      cleanEmail.includes("waiter")
    )
      return "Phục Vụ Bàn";
    if (
      cleanEmail.includes("bep") ||
      cleanEmail.includes("chef") ||
      cleanEmail.includes("kitchen")
    )
      return "Bếp Trưởng & KDS";
    if (
      cleanEmail.includes("thu.ngan") ||
      cleanEmail.includes("cashier") ||
      cleanEmail.includes("ketoan") ||
      cleanEmail.includes("thungan")
    )
      return "Thu Ngân / Kế Toán";
    if (
      cleanEmail.includes("khach") ||
      cleanEmail.includes("guest") ||
      cleanEmail.includes("customer")
    )
      return "Khách Hàng (Tự gọi món)";
    return "Ban Quản Lý | Điều Hành";
  };

  // Selected table helper for Cashier & Receipt routing links
  const [selectedTableChoice, setSelectedTableChoice] = useState(null);

  // Selected table ID for guest ordering view simulation
  const [selectedGuestTableId, setSelectedGuestTableId] = useState(3);

  // Latest print cashier bill session state
  const [receiptData, setReceiptData] = useState(null);

  // Mobile sidebar trigger toggler
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Real-time ticking system clock
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("vi-VN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleLoginSuccess = (email) => {
    setUserSession(email);
    localStorage.setItem("lumiere_session", email);
    // Jump to the first allowed view that is not the login screen itself
    const allowed = getAllowedViews(email);
    const target = allowed.find((v) => v !== "login") || "tables";
    setActiveView(target);
    setToast({
      message: `Chào mừng bạn với vai trò [${getRoleLabel(email)}] đăng nhập hệ thống Lumière thành công.`,
      type: "success",
    });
  };

  const handleLogout = () => {
    setUserSession(null);
    localStorage.removeItem("lumiere_session");
    setActiveView("login");
  };

  // Triggers printable receipt from pos
  const handlePrintReceipt = (
    table,
    subtotal,
    discount,
    finalTotal,
    paymentMethod,
    voucherCode,
  ) => {
    setReceiptData({
      table,
      subtotal,
      discount,
      finalTotal,
      paymentMethod,
      voucherCode,
      dateString: new Date().toLocaleString("vi-VN"),
      invoiceNo: `#INV-840${table.id}`,
    });
    // Redirect view immediately to printed page!
    setActiveView("receipt");
  };

  const navigateToPosBill = (table) => {
    setSelectedTableChoice(table);
    setActiveView("pos");
  };

  const handleGuestCheckInSuccess = (tableNo) => {
    setActiveView("tables"); // Redirect host back to Floor Map to see empty table is now WAITING!
  };

  // Nav items dictionary schema
  const navItems = [
    {
      id: "tables",
      label: "Sơ Đồ Bàn Phục Vụ",
      icon: LayoutGrid,
      count: tables.filter((t) => t.status !== "empty").length,
      desc: "Bản đồ 20 bàn ăn cao cấp",
    },
    {
      id: "pos",
      label: "Thu Ngân POS",
      icon: Receipt,
      desc: "Thanh toán & Chiết khấu hóa đơn",
    },
    {
      id: "kds",
      label: "Điều Phối Bếp (KDS)",
      icon: ChefHat,
      count: tables.reduce(
        (acc, t) => acc + t.orders.filter((o) => o.status != "served").length,
        0,
      ),
      desc: "Giám sát chế biến thời gian thực",
    },
    {
      id: "warehouse",
      label: "Kho Nguyên Vật Liệu",
      icon: Warehouse,
      desc: "Quản trị định mức michelin",
    },
    {
      id: "reservations",
      label: "Khách Đặt Hẹn Trước",
      icon: CalendarRange,
      count: reservations.filter((r) => r.status === "active").length,
      desc: "Kiểm soát lịch đặt trong tuần",
    },
    {
      id: "welcome-guest",
      label: "Check-in Khách Hàng",
      icon: Users,
      desc: "Mô phỏng khách quét mã tại bàn",
    },
    {
      id: "guest-order",
      label: "Khách Tự Gọi Món (QR)",
      icon: Sparkles,
      desc: "Giao diện khách quét mã bàn gọi món",
    },
    {
      id: "qr-manager",
      label: "Quản Lý Mã QR Dán Bàn",
      icon: QrCode,
      desc: "Tạo và in sticker QR dính bàn",
    },
    {
      id: "receipt",
      label: "Văn Bản Phiếu Thu",
      icon: Printer,
      desc: "Thermal bill in ấn thực tế",
    },
    {
      id: "revenue",
      label: "Báo Cáo Tài Chính",
      icon: BarChart3,
      desc: "Thống kê biểu đồ SVG sắc nét",
    },
    {
      id: "login",
      label: "Cổng Quản Trị Hệ Thống",
      icon: LogIn,
      desc: "Phục hồi quyền truy cập ban điều hành",
    },
  ];

  const allowedViews = getAllowedViews(userSession);
  const filteredNavItems = navItems.filter((item) =>
    allowedViews.includes(item.id),
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center font-sans select-none">
        <div className="text-center space-y-4">
          <div className="font-serif text-4xl font-semibold text-[#735c00] tracking-[0.25em] mb-2 animate-pulse">
            LUMIÈRE
          </div>
          <div className="flex justify-center items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#735c00] animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="w-2.5 h-2.5 rounded-full bg-[#735c00] animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="w-2.5 h-2.5 rounded-full bg-[#735c00] animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
          <p className="text-xs text-[#444748] uppercase tracking-[0.2em] font-medium font-mono">
            Đang kết nối cơ sở dữ liệu...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      id="lumiere-root-layout"
      className="min-h-screen bg-slate-50 flex flex-col text-slate-800 antialiased font-sans"
    >
      {/* Upper Brand Header Rail */}
      <header className="bg-white border-b border-[#c4c7c8]/15 h-16 shrink-0 sticky top-0 z-40 px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Mobile menu draw toggler */}
          {userSession &&
            activeView !== "login" &&
            activeView !== "guest-order" && (
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="md:hidden p-2 text-[#735c00] hover:bg-slate-100 rounded-lg cursor-pointer"
                aria-label="Toggle navigation bar menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}

          <div className="flex flex-col">
            <div className="inline-flex items-center gap-1.5 md:gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#735c00] animate-pulse" />
              <h1 className="font-serif text-lg md:text-xl font-bold text-[#1a1c1b] tracking-[0.1em]">
                LUMIÈRE DINING
              </h1>
            </div>
            <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-slate-500 font-mono">
              Bản giao hương ẩm thực tinh tế
            </span>
          </div>
        </div>

        {/* Global info controls with quick role switches */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 text-xs text-[#444748] bg-[#735c00]/5 p-1.5 rounded-lg border border-[#735c00]/10">
            <span className="font-semibold text-[#735c00] flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#735c00]" /> Vai trò:
            </span>
            <span className="font-bold text-[#1a1c1b] uppercase tracking-wider">
              {getRoleLabel(userSession)}
            </span>
            <span className="text-slate-400">|</span>
            <span
              className="font-mono text-[11px] text-slate-500 truncate max-w-[150px]"
              title={userSession || ""}
            >
              {userSession || "Chưa Đăng Nhập"}
            </span>
          </div>

          {/* Clock tracker */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#735c00]/5 border border-[#735c00]/10 rounded-lg select-none">
            <Clock className="w-4 h-4 text-[#735c00]" />
            <span className="font-mono text-xs font-semibold text-[#735c00] tracking-wide">
              {currentTime || "UTC"}
            </span>
          </div>

          {userSession && (
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-xs text-rose-600 font-semibold bg-rose-50 hover:bg-rose-100 border border-rose-100 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
              title="Đăng xuất"
            >
              <LogOut className="w-3.5 h-3.5" />{" "}
              <span className="hidden sm:inline">Rời đi</span>
            </button>
          )}
        </div>
      </header>

      {/* Main split work board */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Sidebar Navigation - Left side desktop */}
        {userSession &&
          activeView !== "login" &&
          activeView !== "guest-order" && (
            <nav
              id="main-navigation-sidebar"
              className={`bg-white border-r border-[#c4c7c8]/15 w-64 md:w-72 fixed md:static inset-y-16 left-0 z-30 transition-transform duration-300 transform shrink-0 p-4 flex flex-col justify-between overflow-y-auto ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
            >
              <div className="space-y-6">
                <div className="px-1 py-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#444748] font-mono opacity-85">
                    Ban Điều Hành Lumière
                  </span>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {getRoleLabel(userSession)}
                  </p>
                </div>

                <ul className="space-y-1.5">
                  {filteredNavItems.map((item) => {
                    const isActive = activeView === item.id;
                    const Icon = item.icon;
                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => {
                            setActiveView(item.id);
                            setIsSidebarOpen(false);
                          }}
                          className={`w-full text-left py-2 px-3.5 rounded-lg flex items-center justify-between transition-all group cursor-pointer ${isActive ? "bg-[#735c00] text-white shadow-sm font-semibold" : "text-[#444748] hover:bg-slate-50 hover:text-[#1a1c1b]"}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon
                              className={`w-4.5 h-4.5 shrink-0 ${isActive ? "text-yellow-300" : "text-slate-400 group-hover:text-[#735c00]"}`}
                            />
                            <span className="text-xs tracking-tight">
                              {item.label}
                            </span>
                          </div>

                          {item.count !== undefined && item.count > 0 ? (
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] font-bold font-mono ${isActive ? "bg-white text-[#735c00]" : "bg-[#735c00]/10 text-[#735c00]"}`}
                            >
                              {item.count}
                            </span>
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                          )}
                        </button>
                        {/* Tiny sub caption on hover sidebar block */}
                        <span className="hidden group-hover:block pl-10 text-[9.5px] text-slate-400 font-mono italic leading-none pt-0.5">
                          {item.desc}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Fine design credit or credentials at the bottom base of the rail */}
              <div className="pt-8 border-t border-slate-100 mt-6 space-y-2">
                <div className="flex items-center gap-1.5 px-3 py-2 bg-[#735c00]/4 rounded-lg text-[10px] text-[#735c00] font-medium font-serif italic justify-center">
                  ✨ Lumière Excellence Portal
                </div>
                <p className="text-[9.5px] text-slate-400/90 pl-3 leading-relaxed font-mono">
                  Vai trò: {getRoleLabel(userSession)}
                  <br />
                  Database: Local-Storage Synced
                  <br />
                  Framework: React 19 + Tailwind v4
                </p>
              </div>
            </nav>
          )}

        {/* Backpanel touch close drawer overlay on mobile */}
        {isSidebarOpen && (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-3xs z-20 md:hidden cursor-pointer"
          />
        )}

        {/* Workspace Central Canvas content area */}
        <main
          id="lumiere-viewport"
          className="flex-1 overflow-y-auto px-4 py-6 md:px-8 bg-slate-50 max-w-full"
        >
          <div className="max-w-7xl mx-auto space-y-6">
            {/* View router switcher block */}
            {activeView === "login" && (
              <LoginView onLoginSuccess={handleLoginSuccess} />
            )}

            {activeView === "tables" && (
              <ServerDashboardView
                tables={tables}
                setTables={setTables}
                onOpenBill={navigateToPosBill}
              />
            )}

            {activeView === "pos" && (
              <CashierTerminalView
                tables={tables}
                setTables={setTables}
                onPrintReceipt={handlePrintReceipt}
                activeTableChoice={selectedTableChoice}
              />
            )}

            {activeView === "kds" && (
              <KitchenDisplaySystemView tables={tables} setTables={setTables} />
            )}

            {activeView === "warehouse" && (
              <WarehouseView
                inventory={inventory}
                setInventory={setInventory}
              />
            )}

            {activeView === "reservations" && (
              <ReservationsView
                reservations={reservations}
                setReservations={setReservations}
              />
            )}

            {activeView === "welcome-guest" && (
              <WelcomeGuestView
                tables={tables}
                setTables={setTables}
                onCheckInSuccess={handleGuestCheckInSuccess}
              />
            )}

            {activeView === "guest-order" && (
              <GuestSelfOrderView
                tables={tables}
                setTables={setTables}
                initialTableId={selectedGuestTableId}
              />
            )}

            {activeView === "qr-manager" && (
              <TableQRManagerView
                tables={tables}
                onSimulateScan={(tableId) => {
                  setSelectedGuestTableId(tableId);
                  setActiveView("guest-order");
                }}
              />
            )}

            {activeView === "receipt" && (
              <VoucherReceiptView
                receiptData={receiptData}
                onBack={() => setActiveView("pos")}
              />
            )}

            {activeView === "revenue" && (
              <RevenueReportView stats={initialRevenueStats} />
            )}
          </div>
        </main>
      </div>

      {/* Modern custom toast notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-55 bg-white border border-[#735c00]/25 shadow-[0_12px_40px_rgba(0,0,0,0.15)] rounded-xl p-4 max-w-md flex items-center gap-3.5 border-l-4 border-l-[#735c00] toast-slide-in select-none">
          <div className="bg-[#735c00]/10 p-2.5 rounded-xl text-[#735c00] shrink-0">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-serif font-bold text-sm text-[#1a1c1b] tracking-wide">Hệ thống Lumière</h4>
            <p className="text-xs text-[#444748] mt-0.5 leading-relaxed">{toast.message}</p>
          </div>
          <button 
            onClick={() => setToast(null)}
            className="text-[#c4c7c8] hover:text-[#1a1c1b] font-medium text-lg cursor-pointer h-7 w-7 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors shrink-0"
            aria-label="Đóng thông báo"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
