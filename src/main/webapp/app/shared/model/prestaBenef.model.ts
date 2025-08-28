import { ITypeBenef } from "./typeBenef.model";


export interface IPrestaBenef{
    typeBeneficiaire?: ITypeBenef;
    nombrePresta?: number;
}
export class PrestaBenef implements IPrestaBenef {
    constructor(
      public typeBeneficiaire?: ITypeBenef,
      public nombrePresta?: number
    ) {}
}