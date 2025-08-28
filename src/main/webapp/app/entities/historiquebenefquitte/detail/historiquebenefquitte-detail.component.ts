import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IHistoriquebenefquitte } from '../historiquebenefquitte.model';
import { Beneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';

@Component({
  selector: 'jhi-historiquebenefquitte-detail',
  templateUrl: './historiquebenefquitte-detail.component.html',
})
export class HistoriquebenefquitteDetailComponent implements OnInit {
  beneficiaire: Beneficiaire | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ historiquebenefquitte }) => {
      this.beneficiaire = historiquebenefquitte;
      console.log('historiquebenefquitte', historiquebenefquitte);
    });
  }

  previousState(): void {
    window.history.back();
  }
}
