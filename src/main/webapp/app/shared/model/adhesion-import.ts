import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { Sexe } from 'app/entities/enumerations/sexe.model';
import { ICotisation } from 'app/entities/cotisation/cotisation.model';
import { IRelation } from 'app/entities/relation/relation.model';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { ITitulaire } from 'app/entities/titulaire/titulaire.model';
import { IStructure } from 'app/shared/model/structure.model';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';

export interface IAdhesionToImport {
  adhesion?: IAdhesion;
  beneficiaireDTOS?: IBeneficiaire[];
  typeBeneficiaire?: String;
}

export class AdhesionToImport implements IAdhesionToImport {
  constructor(public adhesion?: IAdhesion, public beneficiaireDTOS?: IBeneficiaire[], public typeBeneficiaire?: String) {}
}
