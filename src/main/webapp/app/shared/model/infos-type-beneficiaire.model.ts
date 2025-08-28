import { ITypeBeneficiaireForfait } from 'app/entities/type-beneficiaire-forfait/type-beneficiaire-forfait.model';
import { IInfosTypeBeneficiaireForfait } from './infos-type-beneficiaire-forfait.model';
import { IPaquetSoin } from 'app/entities/paquet-soin/paquet-soin.model';
import { ICategorie } from './categorie.model';
import { ITypeBeneficiairePaquetSoin } from 'app/entities/type-beneficiaire-paquet-soin/type-beneficiaire-paquet-soin.model';
import { IInfosTypeBeneficiairePaquetSoin } from './infos-type-beneficiaire-paquet-soin.model';

export interface IInfosTypeBeneficiaire {
  id?: number;
  code?: string;
  genre?: string;
  estFe?: boolean | null;
  estGratuit?: boolean | null;
  libelle?: string;
  montantCotisation?: number;
  montantDroitAdhesion?: number;
  periodeObservation?: number;
  structureId?: number;
  typeStructureId?: number;
  userInsertId?: number;
  userUpdateId?: number;
  photo?: string | null;
  photoContentType?: string | null;
  paquetSoin?: IPaquetSoin | null;
  //paquetSoinChoisis?: ITypeBeneficiairePaquetSoin[];
  //infosTypeBeneficiairePaquetSoin?: IInfosTypeBeneficiairePaquetSoin[];

  categorieTB?: ICategorie;
  forfaitChoisis?: ITypeBeneficiaireForfait[];
  infosTypeBeneficiaireForfait?: IInfosTypeBeneficiaireForfait[];
}

export class InfosTypeBeneficiaire implements IInfosTypeBeneficiaire {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public estFe?: boolean | null,
    public estGratuit?: boolean | null,
    public genre?: string,
    public montantCotisation?: number,
    public montantDroitAdhesion?: number,
    public periodeObservation?: number,
    public structureId?: number,
    public typeStructureId?: number,
    public userInsertId?: number,
    public userUpdateId?: number,
    public photo?: string | null,
    public photoContentType?: string | null,
    //public paquetSoins? : IPaquetSoin[],
    public categorieTB?: ICategorie,
    public paquetSoin?: IPaquetSoin | null,
    // public paquetSoinChoisis?: ITypeBeneficiairePaquetSoin[],
    //public infosTypeBeneficiairePaquetSoin?: IInfosTypeBeneficiairePaquetSoin[],
    public forfaitChoisis?: ITypeBeneficiaireForfait[],
    public infosTypeBeneficiaireForfait?: IInfosTypeBeneficiaireForfait[]
  ) {}
}
