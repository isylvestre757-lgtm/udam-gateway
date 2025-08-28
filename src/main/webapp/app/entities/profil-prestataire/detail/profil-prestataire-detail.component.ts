import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IProfilPrestataire } from '../profil-prestataire.model';

@Component({
  selector: 'jhi-profil-prestataire-detail',
  templateUrl: './profil-prestataire-detail.component.html',
})
export class ProfilPrestataireDetailComponent implements OnInit {
  profilPrestataire: IProfilPrestataire | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ profilPrestataire }) => {
      this.profilPrestataire = profilPrestataire;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
