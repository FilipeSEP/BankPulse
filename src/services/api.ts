// Camada de serviços. Para integrar o FastAPI, troque o corpo destas funções por fetch('/api/...').
import { COMPLAINTS } from '../mocks/complaints'
import type { Complaint, Filters } from '../types'
export async function getComplaints(f: Filters): Promise<Complaint[]> {
  await new Promise(r => setTimeout(r, 250)) // simula latência (estado de carregamento)
  return COMPLAINTS.filter(c =>
    (f.institution === 'todas' || c.institution === f.institution) &&
    (f.region === 'todas' || c.region === f.region) &&
    (f.category === 'todas' || c.category === f.category))
}
