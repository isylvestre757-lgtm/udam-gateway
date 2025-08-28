import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ISchemaComptable } from './model/schema-comptable.model';

@Component({
  selector: 'jhi-schema-comptable-detail',
  templateUrl: './schema-comptable-detail.component.html',
})
export class SchemaComptableDetailComponent implements OnInit {
  schemaComptable?: ISchemaComptable;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ schemaComptable }) => {
      this.schemaComptable = schemaComptable;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
