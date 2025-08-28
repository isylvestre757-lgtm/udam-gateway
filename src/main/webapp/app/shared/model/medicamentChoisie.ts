import { IMedicamentDTO } from './medicament';
import { IMedicamentAvecTauxDTO } from './MedicamentAvecTauxDTO';

export interface IMedicamentChoisieDTO {
  medicament?: IMedicamentAvecTauxDTO | null;
  montant?: number | null;
  qte?: number | null;
  posologie?: string | null;
  partClient?: number | null;
  partAssureur?: number | null;
}

export class MedicamentChoisieDTO implements IMedicamentChoisieDTO {
  constructor(
    public medicament?: IMedicamentAvecTauxDTO | null,
    public montant?: number | null,
    public qte?: number | null,
    public posologie?: string | null,
    public partClient?: number | null,
    public partAssureur?: number | null
  ) {}
}
