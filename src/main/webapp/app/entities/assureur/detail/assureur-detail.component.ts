import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IStructure } from 'app/shared/model/structure.model';

@Component({
  selector: 'jhi-assureur-detail',
  templateUrl: './assureur-detail.component.html',
})
export class AssureurDetailComponent implements OnInit {
  structure?: IStructure;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ structure }) => {
      this.structure = structure;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
