/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { request, USE_MOCK } from './apiClient';
import { initialReservations } from '../types';

const getMockReservations = () => {
  const saved = localStorage.getItem("lumiere_reservations");
  if (!saved) {
    localStorage.setItem("lumiere_reservations", JSON.stringify(initialReservations));
    return initialReservations;
  }
  return JSON.parse(saved);
};

const saveMockReservations = (reservations) => {
  localStorage.setItem("lumiere_reservations", JSON.stringify(reservations));
};

export const reservationService = {
  // Lấy danh sách lịch hẹn
  getAll: async () => {
    if (USE_MOCK) {
      await new Promise(resolve => setTimeout(resolve, 300));
      return getMockReservations();
    }
    return request('/reservations');
  },

  // Cập nhật/Đồng bộ toàn bộ lịch hẹn
  saveAll: async (reservations) => {
    if (USE_MOCK) {
      saveMockReservations(reservations);
      return reservations;
    }
    return request('/reservations/bulk', {
      method: 'PUT',
      body: reservations
    });
  },

  // Thêm mới lịch hẹn
  create: async (newReservation) => {
    if (USE_MOCK) {
      await new Promise(resolve => setTimeout(resolve, 250));
      const reservations = getMockReservations();
      reservations.push(newReservation);
      saveMockReservations(reservations);
      return newReservation;
    }
    return request('/reservations', {
      method: 'POST',
      body: newReservation
    });
  }
};
