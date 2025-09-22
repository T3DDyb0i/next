"use client";
import { create } from "zustand";

export type Portfolio = {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  school: string;
  gpa: number;
  talent: string;
  reason: string;
  major: string;
  university: string;
  imageUrl?: string; // สำหรับรูปนักเรียน
  activities?: string[]; // กิจกรรม/รางวัล/ผลงาน
};

type PortfolioState = {
  items: Portfolio[];
  add: (data: Omit<Portfolio, "id">) => void;
};

export const usePortfolio = create<PortfolioState>((set) => ({
  items: [],
  add: (data) =>
    set((state) => ({
      items: [
        { id: crypto.randomUUID(), ...data },
        ...state.items,
      ],
    })),
}));