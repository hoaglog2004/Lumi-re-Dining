/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

// Cờ bật/tắt dữ liệu giả lập (Mock).
// - Đặt thành true: Đọc/ghi dữ liệu tạm thời từ Local Storage để chạy Frontend độc lập.
// - Đặt thành false: Gọi REST API thật từ Backend Java (Spring Boot).
export const USE_MOCK = true;

/**
 * Thực hiện yêu cầu HTTP bất đồng bộ (fetch wrapper) tới Backend.
 * @param {string} endpoint - Đường dẫn endpoint (VD: '/tables')
 * @param {object} options - Tùy chọn Fetch (method, body, headers, etc.)
 */
export async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
  };

  if (options.body) {
    config.body = JSON.stringify(options.body);
  }

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Lỗi từ hệ thống Backend (Mã lỗi: ${response.status})`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Lỗi kết nối API [${config.method || 'GET'} ${endpoint}]:`, error);
    throw error;
  }
}
