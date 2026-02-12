// Gateway: Stock Management
// Responsável apenas por comunicação de estoque com o backend

import { apiClient, type ApiResponse } from './config';

export interface StockBalanceApiResponse {
  id: string;
  itemId: string;
  quantity: number;
  minimumQuantity?: number;
  lastMovementAt: string;
  updatedAt: string;
}

export interface StockMovementApiResponse {
  id: string;
  itemId: string;
  type: 'ENTRY' | 'EXIT' | 'ADJUSTMENT';
  quantity: number;
  balanceBefore: number;
  balanceAfter: number;
  reason: string;
  requisitionId?: string;
  userId: string;
  createdAt: string;
}

export interface StockAlertApiResponse {
  itemId: string;
  itemDescription: string;
  currentQuantity: number;
  minimumQuantity: number;
  difference: number;
}

export interface RegisterStockEntryRequest {
  itemId: string;
  quantity: number;
  reason: string;
}

export interface RegisterStockAdjustmentRequest {
  itemId: string;
  quantity: number;
  reason: string;
}

export interface RegisterStockExitRequest {
  itemId: string;
  quantity: number;
  reason: string;
  requisitionId?: string;
}

export class StockGateway {
  private isJsonServer(): boolean {
    const baseURL =
      (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
      (import.meta.env.VITE_API_URL as string | undefined) ||
      '';
    return /(^|\/\/)(localhost|127\.0\.0\.1):(3333|3001)(\/|$)/.test(baseURL);
  }

  private async getBalanceByItemJson(itemId: string): Promise<ApiResponse<StockBalanceApiResponse>> {
    const response = await apiClient.get<StockBalanceApiResponse[]>(`/stockBalances?itemId=${encodeURIComponent(itemId)}`);
    return {
      success: true,
      data: (response.data && (response.data as any[])[0]) as unknown as StockBalanceApiResponse,
      message: response.message,
    };
  }

  // Saldos
  async getAllBalances(): Promise<ApiResponse<StockBalanceApiResponse[]>> {
    if (this.isJsonServer()) {
      return apiClient.get<StockBalanceApiResponse[]>('/stockBalances');
    }
    return apiClient.get<StockBalanceApiResponse[]>('/stock/balances');
  }

  async getBalanceByItem(itemId: string): Promise<ApiResponse<StockBalanceApiResponse>> {
    if (this.isJsonServer()) {
      return this.getBalanceByItemJson(itemId);
    }
    return apiClient.get<StockBalanceApiResponse>(`/stock/balances/${itemId}`);
  }

  // Movimentações
  async getAllMovements(): Promise<ApiResponse<StockMovementApiResponse[]>> {
    if (this.isJsonServer()) {
      return apiClient.get<StockMovementApiResponse[]>('/stockMovements');
    }
    return apiClient.get<StockMovementApiResponse[]>('/stock/movements');
  }

  async getMovementsByItem(itemId: string): Promise<ApiResponse<StockMovementApiResponse[]>> {
    if (this.isJsonServer()) {
      return apiClient.get<StockMovementApiResponse[]>(`/stockMovements?itemId=${encodeURIComponent(itemId)}`);
    }
    return apiClient.get<StockMovementApiResponse[]>(`/stock/movements?itemId=${itemId}`);
  }

  async getMovementsByPeriod(startDate: string, endDate: string): Promise<ApiResponse<StockMovementApiResponse[]>> {
    if (this.isJsonServer()) {
      // json-server não filtra por período automaticamente; deixamos o frontend/usecase filtrar.
      return apiClient.get<StockMovementApiResponse[]>('/stockMovements');
    }
    return apiClient.get<StockMovementApiResponse[]>(`/stock/movements?startDate=${startDate}&endDate=${endDate}`);
  }

  // Entradas
  async registerEntry(data: RegisterStockEntryRequest): Promise<ApiResponse<StockMovementApiResponse>> {
    if (!this.isJsonServer()) {
      return apiClient.post<StockMovementApiResponse>('/stock/entry', data);
    }

    // json-server: cria movement + atualiza balance
    const currentBalanceResp = await this.getBalanceByItemJson(data.itemId);
    const currentBalance = currentBalanceResp.data;
    const now = new Date().toISOString();

    const balanceBefore = currentBalance?.quantity ?? 0;
    const balanceAfter = balanceBefore + data.quantity;

    const movement: StockMovementApiResponse = {
      id: String(Date.now()),
      itemId: data.itemId,
      type: 'ENTRY',
      quantity: data.quantity,
      balanceBefore,
      balanceAfter,
      reason: data.reason,
      requisitionId: undefined,
      userId: 'system',
      createdAt: now,
    };

    await apiClient.post<StockMovementApiResponse>('/stockMovements', movement);

    if (currentBalance?.id) {
      await apiClient.put<StockBalanceApiResponse>(`/stockBalances/${currentBalance.id}`, {
        ...currentBalance,
        quantity: balanceAfter,
        lastMovementAt: now,
        updatedAt: now,
      });
    } else {
      await apiClient.post<StockBalanceApiResponse>('/stockBalances', {
        id: String(Date.now()),
        itemId: data.itemId,
        quantity: balanceAfter,
        minimumQuantity: 0,
        lastMovementAt: now,
        updatedAt: now,
      });
    }

    return { success: true, data: movement };
  }

  // Ajustes
  async registerAdjustment(data: RegisterStockAdjustmentRequest): Promise<ApiResponse<StockMovementApiResponse>> {
    if (!this.isJsonServer()) {
      return apiClient.post<StockMovementApiResponse>('/stock/adjustment', data);
    }

    const currentBalanceResp = await this.getBalanceByItemJson(data.itemId);
    const currentBalance = currentBalanceResp.data;
    const now = new Date().toISOString();

    const balanceBefore = currentBalance?.quantity ?? 0;
    const balanceAfter = balanceBefore + data.quantity;

    const movement: StockMovementApiResponse = {
      id: String(Date.now()),
      itemId: data.itemId,
      type: 'ADJUSTMENT',
      quantity: data.quantity,
      balanceBefore,
      balanceAfter,
      reason: data.reason,
      requisitionId: undefined,
      userId: 'system',
      createdAt: now,
    };

    await apiClient.post<StockMovementApiResponse>('/stockMovements', movement);

    if (currentBalance?.id) {
      await apiClient.put<StockBalanceApiResponse>(`/stockBalances/${currentBalance.id}`, {
        ...currentBalance,
        quantity: balanceAfter,
        lastMovementAt: now,
        updatedAt: now,
      });
    } else {
      await apiClient.post<StockBalanceApiResponse>('/stockBalances', {
        id: String(Date.now()),
        itemId: data.itemId,
        quantity: balanceAfter,
        minimumQuantity: 0,
        lastMovementAt: now,
        updatedAt: now,
      });
    }

    return { success: true, data: movement };
  }

  // Saídas
  async registerExit(data: RegisterStockExitRequest): Promise<ApiResponse<StockMovementApiResponse>> {
    if (!this.isJsonServer()) {
      return apiClient.post<StockMovementApiResponse>('/stock/exit', data);
    }

    const currentBalanceResp = await this.getBalanceByItemJson(data.itemId);
    const currentBalance = currentBalanceResp.data;
    const now = new Date().toISOString();

    const balanceBefore = currentBalance?.quantity ?? 0;
    const balanceAfter = balanceBefore - data.quantity;

    const movement: StockMovementApiResponse = {
      id: String(Date.now()),
      itemId: data.itemId,
      type: 'EXIT',
      quantity: data.quantity,
      balanceBefore,
      balanceAfter,
      reason: data.reason,
      requisitionId: data.requisitionId,
      userId: 'system',
      createdAt: now,
    };

    await apiClient.post<StockMovementApiResponse>('/stockMovements', movement);

    if (currentBalance?.id) {
      await apiClient.put<StockBalanceApiResponse>(`/stockBalances/${currentBalance.id}`, {
        ...currentBalance,
        quantity: balanceAfter,
        lastMovementAt: now,
        updatedAt: now,
      });
    } else {
      await apiClient.post<StockBalanceApiResponse>('/stockBalances', {
        id: String(Date.now()),
        itemId: data.itemId,
        quantity: balanceAfter,
        minimumQuantity: 0,
        lastMovementAt: now,
        updatedAt: now,
      });
    }

    return { success: true, data: movement };
  }

  // Alertas
  async getCriticalStock(): Promise<ApiResponse<StockAlertApiResponse[]>> {
    if (!this.isJsonServer()) {
      return apiClient.get<StockAlertApiResponse[]>('/stock/alerts');
    }

    // json-server: calcula alertas a partir de /stockBalances (e minimumQuantity)
    const balancesResp = await apiClient.get<StockBalanceApiResponse[]>('/stockBalances');
    const alerts = (balancesResp.data || [])
      .filter((b) => (b.minimumQuantity ?? 0) > 0 && b.quantity < (b.minimumQuantity ?? 0))
      .map((b) => ({
        itemId: b.itemId,
        itemDescription: b.itemId,
        currentQuantity: b.quantity,
        minimumQuantity: b.minimumQuantity ?? 0,
        difference: (b.minimumQuantity ?? 0) - b.quantity,
      }));

    return { success: true, data: alerts };
  }
}

export const stockGateway = new StockGateway();
