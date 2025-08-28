import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ICompteBancaire } from 'app/entities/compte-bancaire/model/compte-bancaire.model';

@Component({
  selector: 'jhi-compte-bancaire-detail',
  templateUrl: './compte-bancaire-detail.component.html',
})
export class CompteBancaireDetailComponent implements OnInit {
  compteBancaire!: ICompteBancaire;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ compteBancaire }) => {
      this.compteBancaire = compteBancaire;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
