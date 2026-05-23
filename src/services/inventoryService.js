/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { request, USE_MOCK } from './apiClient';
import { initialInventory } from '../types';

const getMockInventory = () => {
  const saved = localStorage.getItem("lumiere_inventory");
  if (!saved) {
    localStorage.setItem("lumiere_inventory", JSON.stringify(initialInventory));
    return initialInventory;
  }
  return JSON.parse(saved);
};

const saveMockInventory = (inventory) => {
  localStorage.setItem("lumiere_inventory", JSON.stringify(inventory));
};

export const inventoryService = {
  // Lấy danh sách hàng tồn kho
  getAll: async () => {
    if (USE_MOCK) {
      await new Promise(resolve => setTimeout(resolve, 300));
      return getMockInventory();
    }
    return request('/inventory');
  },

  // Cập nhật toàn bộ kho hàng (Dành cho đồng bộ nhanh)
  saveAll: async (inventory) => {
    if (USE_MOCK) {
      saveMockInventory(inventory);
      return inventory;
    }
    return request('/inventory/bulk', {
      method: 'PUT',
      body: inventory
    });
  },

  // Cập nhật chi tiết mặt hàng trong kho
  update: async (itemId, updatedData) => {
    if (USE_MOCK) {
      await new Promise(resolve => setTimeout(resolve, 200));
      const inventory = getMockInventory();
      const idx = inventory.findIndex(item => item.id === itemId);
      if (idx !== -1) {
        inventory[idx] = { ...inventory[idx], ...updatedData };
        saveMockInventory(inventory);
        return inventory[idx];
      }
      throw new Error(`Không tìm thấy mặt hàng với ID ${itemId}`);
    }
    return request(`/inventory/${itemId}`, {
      method: 'PUT',
      body: updatedData
    });
  }
};
