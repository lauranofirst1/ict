import { apiGet, delayed, DEMO_MODE } from "@/api/client";
import { tanks } from "@/mocks/tanks";
import type { Tank } from "@/types/domain";

export function getTanks() {
  return DEMO_MODE ? delayed(tanks) : apiGet<Tank[]>("/tanks");
}

export async function getTank(tankId: string) {
  if (DEMO_MODE) {
    const tank = tanks.find((item) => item.id === tankId) ?? tanks[0];
    return delayed(tank);
  }
  return apiGet<Tank>(`/tanks/${tankId}`);
}
