export interface IDetailFactureIndiv {
  id?: number;
  accompagnantNom?: string;
  accompagnantPrenom?: string;
  accompagnantCni?: string;
  accompagnantRelation?: string;
  accompagnantTel?: string;
}

export class DetailFactureIndiv implements IDetailFactureIndiv {
  constructor(
    public id?: number,
    public accompagnantNom?: string,
    public accompagnantPrenom?: string,
    public accompagnantCni?: string,
    public accompagnantRelation?: string,
    public accompagnantTel?: string
  ) {}
}
