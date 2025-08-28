import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IPersonne } from 'app/shared/model/personne.model';
import { IStructure } from 'app/shared/model/structure.model';

@Component({
  selector: 'jhi-personne-detail',
  templateUrl: './compte-assureur-detail.component.html',
})
export class CompteAssureurDetailComponent implements OnInit {
  personne?: IPersonne;
  structure?: IStructure;
  userId?: number;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ personne }) => {
      this.personne = personne;
    });

    this.activatedRoute.data.subscribe(({ structure }) => {
      this.structure = structure;
    });

    this.userId = Number(this.activatedRoute.snapshot.paramMap.get('id'));
  }

  previousState(): void {
    window.history.back();
  }
}
