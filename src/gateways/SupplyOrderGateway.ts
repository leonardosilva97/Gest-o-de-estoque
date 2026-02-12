// Gateway: Supply Order Management
// Responsável apenas por comunicação de ordens de fornecimento com o backend

import { apiClient, type ApiResponse } from './config';

export interface SupplyOrderItemApiResponse {
  itemId: string;
  itemDescription: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface SupplyOrderApiResponse {
  id: string;
  requisitionId: string;
  supplierId: string;
  supplierName: string;
  requestingUnit: string;
  items: SupplyOrderItemApiResponse[];
  totalValue: number;
  generatedBy: string;
  generatedByName?: string;
  generatedAt: string;
  readonly: boolean;
}

export interface GenerateSupplyOrderRequest {
  requisitionId: string;
}

export class SupplyOrderGateway {
  private isJsonServer(): boolean {
    const baseURL =
      (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
      (import.meta.env.VITE_API_URL as string | undefined) ||
      '';
    return /(^|\/\/)(localhost|127\.0\.0\.1):(3333|3001)(\/|$)/.test(baseURL);
  }

  private basePath(): string {
    // json-server resources exist at root and use camelCase collections
    return this.isJsonServer() ? '/supplyOrders' : '/supply-orders';
  }

  async getAll(): Promise<ApiResponse<SupplyOrderApiResponse[]>> {
    return apiClient.get<SupplyOrderApiResponse[]>(this.basePath());
  }

  async getById(id: string): Promise<ApiResponse<SupplyOrderApiResponse>> {
    return apiClient.get<SupplyOrderApiResponse>(`${this.basePath()}/${id}`);
  }

  async getByRequisition(requisitionId: string): Promise<ApiResponse<SupplyOrderApiResponse[]>> {
    return apiClient.get<SupplyOrderApiResponse[]>(`${this.basePath()}?requisitionId=${encodeURIComponent(requisitionId)}`);
  }

  async getBySupplier(supplierId: string): Promise<ApiResponse<SupplyOrderApiResponse[]>> {
    return apiClient.get<SupplyOrderApiResponse[]>(`${this.basePath()}?supplierId=${encodeURIComponent(supplierId)}`);
  }

  async getByPeriod(startDate: string, endDate: string): Promise<ApiResponse<SupplyOrderApiResponse[]>> {
    return apiClient.get<SupplyOrderApiResponse[]>(
      `${this.basePath()}?startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}`
    );
  }

  async generate(data: GenerateSupplyOrderRequest): Promise<ApiResponse<SupplyOrderApiResponse>> {
    if (this.isJsonServer()) {
      // json-server: gerar ordem manualmente
      const requisitionResp = await apiClient.get<any>(`/requisitions/${data.requisitionId}`);
      const requisition = requisitionResp.data;
      if (!requisition) {
        throw new Error('Requisição não encontrada para gerar ordem');
      }

      const itemsResp = await apiClient.get<any[]>('/items');
      const suppliersResp = await apiClient.get<any[]>('/suppliers');

      const itemsById = new Map((itemsResp.data || []).map((it: any) => [String(it.id), it]));
      const suppliersById = new Map((suppliersResp.data || []).map((sp: any) => [String(sp.id), sp]));

      const supplierIds = new Set(
        (requisition.items || [])
          .map((ri: any) => itemsById.get(String(ri.itemId))?.supplierId)
          .filter(Boolean)
      );
      const supplierId = supplierIds.size > 0 ? Array.from(supplierIds)[0] : '';
      const supplier = suppliersById.get(String(supplierId));

      const items = (requisition.items || []).map((ri: any) => {
        const itemData = itemsById.get(String(ri.itemId));
        const unitPrice = ri.unitPrice ?? itemData?.unitPrice ?? 0;
        const totalPrice = ri.totalPrice ?? unitPrice * (ri.quantity ?? 0);
        return {
          itemId: String(ri.itemId),
          itemDescription: ri.itemDescription || itemData?.description || `Item ${ri.itemId}`,
          quantity: ri.quantity ?? 0,
          unitPrice,
          totalPrice,
        };
      });

      const totalValue = items.reduce((sum: number, it: any) => sum + (it.totalPrice ?? 0), 0);
      const now = new Date().toISOString();

      const order: SupplyOrderApiResponse = {
        id: String(Date.now()),
        requisitionId: String(requisition.id),
        supplierId: supplierId ? String(supplierId) : '',
        supplierName: supplier?.companyName || 'Fornecedor',
        requestingUnit: requisition.requestingUnit || '',
        items,
        totalValue,
        generatedBy: requisition.reviewedBy || 'system',
        generatedByName: requisition.reviewedByName || undefined,
        generatedAt: now,
        readonly: true,
      };

      const created = await apiClient.post<SupplyOrderApiResponse>(this.basePath(), order);
      return created;
    }
    return apiClient.post<SupplyOrderApiResponse>(`${this.basePath()}/generate`, data);
  }
}

export const supplyOrderGateway = new SupplyOrderGateway();
