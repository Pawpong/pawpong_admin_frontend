import apiClient from '../../../shared/api/axios';
import type { ApiResponse } from '../../../shared/types/api.types';

export interface SettlementMonth {
  month: string;
  gcp: number;
  iwinv: number;
  iwinvVat: number;
}

export interface Settlement {
  asOf: string;
  months: SettlementMonth[];
  confirmed: { supply: number; gcpVat: number; vat: number; gross: number };
  pending: { gcpThrough: string; gcp: number; iwinvThrough: string; iwinv: number };
}

export async function getSettlement() {
  return (await apiClient.get<ApiResponse<Settlement>>('/platform-admin/infra-settlement')).data.data;
}
