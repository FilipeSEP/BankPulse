// Contratos de dados esperados do futuro backend (FastAPI).
export type Status = 'resolvida' | 'nao_resolvida' | 'nao_avaliada'
export interface Complaint {
  id: string; openedAt: string /* ISO yyyy-mm-dd */; institution: string; product: string
  category: string; state: string; region: string; channel: string
  responseDays: number; status: Status; rating: number | null /* 1-5 */
}
export interface Filters { institution: string; region: string; category: string }
export interface Kpis { total: number; resolutionRate: number; avgRating: number; avgResponseDays: number; unresolvedRate: number }
export interface MonthPoint { month: string; total: number; resolutionRate: number }
export interface CountPoint { name: string; value: number }
