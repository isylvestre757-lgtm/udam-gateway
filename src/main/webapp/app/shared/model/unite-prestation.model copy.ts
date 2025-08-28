/*export const enum Niveau {
    PS = 'Poste de santé',
    CS = 'Centre de santé',
    EPS = 'Etablissement public de santé'
}*/
export interface IUnitePrestation {
  id?: number;
  code?: string;
  unite?: string;
  estPS?: boolean | null;
  estCS?: boolean | null;
  estEPS?: boolean | null;
}

export class UnitePrestation implements IUnitePrestation {
  constructor(
    public id?: number,
    public code?: string,
    public unite?: string,
    public estPS?: boolean | null,
    public estCS?: boolean | null,
    public estEPS?: boolean | null
  ) {}
}
