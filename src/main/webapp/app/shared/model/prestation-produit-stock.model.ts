export interface IPrestationProduitStock {
  idPrestationProduit?: number;

  quantite?: number;

  prestationId?: number;

  idProduit?: number;

  estIdentifiable?: boolean;

  libelleProduit?: string;

  codeProduit?: string;

  idCategorie?: number;

  codeCategorie?: string;

  libelleCategorie?: string;

  idStock?: number;

  quantiteStock?: number;
  quantiteStockArray?: number[];
  references?: string[];
}

export class PrestationProduitStock implements IPrestationProduitStock {
  constructor(
    public idPrestationProduit?: number,
    public quantite?: number,
    public prestationId?: number,
    public idProduit?: number,
    public estIdentifiable?: boolean,
    public libelleProduit?: string,
    public codeProduit?: string,
    public idCategorie?: number,
    public codeCategorie?: string,
    public libelleCategorie?: string,
    public idStock?: number,
    public quantiteStock?: number,
    public quantiteStockArray?: number[],
    public references?: string[]
  ) {}
}
