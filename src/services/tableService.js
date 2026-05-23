/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { request, USE_MOCK } from './apiClient';
import { initialTables } from '../types';

// Quản lý dữ liệu giả lập trong Local Storage
const getMockTables = () => {
  const saved = localStorage.getItem("lumiere_tables");
  if (!saved) {
    localStorage.setItem("lumiere_tables", JSON.stringify(initialTables));
    return initialTables;
  }
  return JSON.parse(saved);
};

const saveMockTables = (tables) => {
  localStorage.setItem("lumiere_tables", JSON.stringify(tables));
};

export const tableService = {
  // Lấy toàn bộ danh sách bàn
  getAll: async () => {
    if (USE_MOCK) {
      await new Promise(resolve => setTimeout(resolve, 300)); // Giả lập độ trễ mạng
      return getMockTables();
    }
    return request('/tables');
  },

  // Lưu toàn bộ danh sách bàn (Dành cho đồng bộ nhanh)
  saveAll: async (tables) => {
    if (USE_MOCK) {
      saveMockTables(tables);
      return tables;
    }
    // Trong môi trường thật, Backend Java sẽ tự quản lý việc lưu qua Database.
    // Để tương thích, chúng ta giả lập gửi toàn bộ dữ liệu qua PUT
    return request('/tables/bulk', {
      method: 'PUT',
      body: tables
    });
  },

  // Cập nhật chi tiết một bàn
  update: async (tableId, updatedData) => {
    if (USE_MOCK) {
      await new Promise(resolve => setTimeout(resolve, 200));
      const tables = getMockTables();
      const idx = tables.findIndex(t => t.id === tableId);
      if (idx !== -1) {
        tables[idx] = { ...tables[idx], ...updatedData };
        saveMockTables(tables);
        return tables[idx];
      }
      throw new Error(`Không tìm thấy bàn với ID ${tableId}`);
    }
    return request(`/tables/${tableId}`, {
      method: 'PUT',
      body: updatedData
    });
  }
};
