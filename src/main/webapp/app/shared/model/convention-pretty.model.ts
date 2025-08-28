import { Moment } from 'moment';
import { IStructure } from './structure.model';
import { IPaquetSoinsServiceOffert } from './paquet-soins-service-offert.model';

export interface IConventionPretty {
  id?: number;
  dateCreation?: Moment;
  etat?: boolean;
  denomination?: string;
  dateDebutPeriode?: Moment;
  dateFinPeriode?: Moment;
  caution?: number;
  structureAssureur?: IStructure;
  structurePrestataire?: IStructure;
  paquetSoinsServiceOfferts?: IPaquetSoinsServiceOffert[];
}

export class ConventionPretty implements IConventionPretty {
  constructor(
    public id?: number,
    public dateCreation?: Moment,
    public etat?: boolean,
    public denomination?: string,
    public dateDebutPeriode?: Moment,
    public dateFinPeriode?: Moment,
    public caution?: number,
    public structureAssureur?: IStructure,
    public structurePrestataire?: IStructure,
    public paquetSoinsServiceOfferts?: IPaquetSoinsServiceOffert[]
  ) {
    this.etat = this.etat || false;
  }
}
