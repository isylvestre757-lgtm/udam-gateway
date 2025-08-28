import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'jhi-carte-benef',
  templateUrl: './carte-beneficiaire.component.html',
})
export class CarteBenaficiaireComponent implements OnInit {
  isSaving = false;
  titre?: string;

  constructor() {}

  ngOnInit(): void {
    //alert(this.beneficiaire?.adhesion?.id)
    //alert(this.departement?.libelle);
  }
}
