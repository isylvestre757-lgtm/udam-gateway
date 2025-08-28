import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { INatureOperation } from 'app/entities/nature-operation/model/nature-operation.model';

@Component({
  selector: 'jhi-nature-operation-detail',
  templateUrl: './nature-operation-detail.component.html',
})
export class NatureOperationDetailComponent implements OnInit {
  natureOperation?: INatureOperation;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ natureOperation }) => {
      this.natureOperation = natureOperation;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
