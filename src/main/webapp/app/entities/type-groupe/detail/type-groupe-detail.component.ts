import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeGroupe } from '../type-groupe.model';

@Component({
  selector: 'jhi-type-groupe-detail',
  templateUrl: './type-groupe-detail.component.html',
})
export class TypeGroupeDetailComponent implements OnInit {
  typeGroupe: ITypeGroupe | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ typeGroupe }) => {
      this.typeGroupe = typeGroupe;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
