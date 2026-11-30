// Base sintética determinística (semente fixa). Nenhum dado real.
import type { Complaint, Status } from '../types'
export const INSTITUTIONS = ['Itaú','Bradesco','Santander','Banco do Brasil','Caixa Econômica Federal','Nubank','Inter']
export const CATEGORIES = ['Cobrança indevida','Cartão de crédito','Atendimento','Conta digital','Cancelamento de serviço','Tarifas']
export const PRODUCTS = ['Conta corrente','Cartão de crédito','Conta digital','Financiamento']
export const CHANNELS = ['Aplicativo','Agência','Internet','Telefone']
const STATES: [string,string][] = [['SP','Sudeste'],['RJ','Sudeste'],['MG','Sudeste'],['RS','Sul'],['PR','Sul'],['BA','Nordeste'],['PE','Nordeste'],['CE','Nordeste'],['DF','Centro-Oeste'],['GO','Centro-Oeste'],['PA','Norte'],['AM','Norte']]
export const REGIONS = ['Norte','Nordeste','Centro-Oeste','Sudeste','Sul']
function rng(seed: number) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const r = rng(2024)
const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)]
export const COMPLAINTS: Complaint[] = Array.from({ length: 900 }, (_, i) => {
  const [state, region] = pick(STATES)
  const m = Math.floor(r() * 18), d = 1 + Math.floor(r() * 27)
  const openedAt = `${2025 + Math.floor(m / 12)}-${String((m % 12) + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`
  const x = r(); const status: Status = x < 0.28 ? 'nao_avaliada' : x < 0.72 ? 'resolvida' : 'nao_resolvida'
  const rating = status === 'nao_avaliada' ? null : status === 'resolvida' ? 3 + Math.floor(r() * 3) : 1 + Math.floor(r() * 3)
  return { id: `DEMO-${String(i + 1).padStart(5,'0')}`, openedAt, institution: pick(INSTITUTIONS), product: pick(PRODUCTS),
    category: pick(CATEGORIES), state, region, channel: pick(CHANNELS), responseDays: 1 + Math.floor(r() * 10), status, rating }
})
