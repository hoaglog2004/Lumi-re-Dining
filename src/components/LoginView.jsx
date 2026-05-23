/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldAlert,
  HeartHandshake,
} from "lucide-react";

export default function LoginView({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");

  const isGuest = email.toLowerCase().includes("khach") || email.toLowerCase().includes("guest") || email.toLowerCase().includes("customer");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError("Vui lòng nhập Email hoặc Mã Nhân Viên.");
      return;
    }
    if (!isGuest && password.length < 4) {
      setError("Mật khẩu phải dài từ 4 ký tự trở lên.");
      return;
    }
    setError("");
    onLoginSuccess(email);
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-center font-sans">
      {/* Background radial dots pattern */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-[-1]"
        style={{
          backgroundImage: "radial-gradient(#1a1c1b 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <main className="w-full max-w-md px-4 py-8">
        {/* Login Card */}
        <div className="bg-white rounded-xl shadow-[0_16px_48px_rgba(0,0,0,0.06)] border border-[#c4c7c8]/15 p-8 md:p-12 relative overflow-hidden transition-all duration-300 hover:shadow-[0_24px_56px_rgba(0,0,0,0.08)]">
          {/* Subtle Top Accent bar with premium gold gradient */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#735c00] to-transparent opacity-60" />

          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="font-serif text-3xl font-semibold text-[#735c00] tracking-[0.25em] mb-2 text-glow">
              LUMIÈRE
            </h1>
            <h2 className="font-sans text-xs text-[#444748] uppercase tracking-[0.2em] font-medium">
              Hệ Thống Quản Trị
            </h2>
          </div>

          {/* Quick Preset Buttons */}
          <div className="mb-6 p-3 bg-amber-500/5 border border-amber-500/10 rounded-lg space-y-2">
            <span className="block text-[10px] uppercase font-bold tracking-wider text-amber-800 font-mono">
              Đăng nhập nhanh theo vai trò:
            </span>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setEmail("admin.lumiere@lumiere.com");
                  setPassword("password123");
                }}
                className={`py-1 px-2 border rounded-md text-[10px] font-bold transition-all text-left truncate cursor-pointer ${email === "admin.lumiere@lumiere.com" ? "bg-[#735c00] text-white border-yellow-400" : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"}`}
              >
                👑 Quản Lý
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("nv.nguyenvan@lumiere.com");
                  setPassword("password123");
                }}
                className={`py-1 px-2 border rounded-md text-[10px] font-bold transition-all text-left truncate cursor-pointer ${email === "nv.nguyenvan@lumiere.com" ? "bg-[#735c00] text-white border-yellow-400" : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"}`}
              >
                💁 Phục Vụ
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("bep.truong@lumiere.com");
                  setPassword("password123");
                }}
                className={`py-1 px-2 border rounded-md text-[10px] font-bold transition-all text-left truncate cursor-pointer ${email === "bep.truong@lumiere.com" ? "bg-[#735c00] text-white border-yellow-400" : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"}`}
              >
                👨‍🍳 Đầu Bếp
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("thu.ngan@lumiere.com");
                  setPassword("password123");
                }}
                className={`py-1 px-2 border rounded-md text-[10px] font-bold transition-all text-left truncate cursor-pointer ${email === "thu.ngan@lumiere.com" ? "bg-[#735c00] text-white border-yellow-400" : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"}`}
              >
                💵 Thu Ngân
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("khach.vanglai@lumiere.com");
                  setPassword("");
                }}
                className={`py-1 px-2 border rounded-md text-[10px] font-bold transition-all text-left truncate cursor-pointer ${email === "khach.vanglai@lumiere.com" ? "bg-[#735c00] text-white border-yellow-400" : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"}`}
              >
                📱 Khách (QR)
              </button>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-red-600 text-xs flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label
                className="block text-xs uppercase tracking-wider text-[#444748] font-semibold mb-2"
                htmlFor="email"
              >
                Email / Mã Nhân Viên
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#c4c7c8] opacity-80" />
                <input
                  type="text"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-12 pl-12 pr-4 bg-transparent border border-[#c4c7c8]/30 rounded-lg text-sm text-[#1a1c1b] placeholder-[#c4c7c8] focus:ring-0 input-gold-focus transition-colors duration-200 shadow-sm"
                  placeholder="VD: nv.nguyenvan@lumiere.com"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  className="block text-xs uppercase tracking-wider text-[#444748] font-semibold"
                  htmlFor="password"
                >
                  Mật khẩu {isGuest && <span className="text-amber-600 font-serif italic normal-case font-normal text-[10px] ml-1">*(Không cần mật khẩu)*</span>}
                </label>
                <a
                  href="#forgot"
                  onClick={(e) => {
                    e.preventDefault();
                    alert(
                      "Vui lòng liên hệ IT Support (SĐT nội bộ: 9999) để đặt lại mật khẩu của bạn.",
                    );
                  }}
                  className="text-[11px] text-[#735c00] font-medium hover:text-[#574500] hover:underline transition-colors duration-200"
                >
                  Quên mật khẩu?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#c4c7c8] opacity-80" />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 pl-12 pr-12 bg-transparent border border-[#c4c7c8]/30 rounded-lg text-sm text-[#1a1c1b] placeholder-[#c4c7c8] focus:ring-0 input-gold-focus transition-colors duration-200 shadow-sm"
                  placeholder={isGuest ? "Không cần mật khẩu" : "••••••••"}
                  required={!isGuest}
                />

                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#c4c7c8] hover:text-[#735c00] transition-colors duration-200"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember-me"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-[#c4c7c8]/50 text-[#735c00] focus:ring-[#735c00] bg-transparent cursor-pointer"
              />

              <label
                className="ml-2 block text-sm text-[#444748] cursor-pointer selection:bg-transparent"
                htmlFor="remember-me"
              >
                Duy trì đăng nhập
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full h-12 bg-[#735c00] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-lg hover:bg-[#574500] hover:shadow-md active:scale-[0.98] transition-all duration-200 flex justify-center items-center shadow-sm"
            >
              Đăng Nhập
            </button>
          </form>

          {/* Support Contact */}
          <div className="mt-8 text-center border-t border-[#c4c7c8]/10 pt-6">
            <p className="text-[12px] text-[#444748] flex items-center justify-center gap-1.5">
              <span>Cần hỗ trợ?</span>
              <a
                href="#support"
                onClick={(e) => {
                  e.preventDefault();
                  alert(
                    "Tổng đài IT Support hoạt động 24/7. Vui lòng gọi Hotline: 028 3822 9999.",
                  );
                }}
                className="text-[#735c00] hover:underline font-medium inline-flex items-center gap-0.5"
              >
                <HeartHandshake className="w-3.5 h-3.5 inline" /> Liên hệ IT
                Support
              </a>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="font-mono text-xs text-[#444748]/60">
            Lumière Dining Management System v1.0
          </p>
        </div>
      </main>
    </div>
  );
}
