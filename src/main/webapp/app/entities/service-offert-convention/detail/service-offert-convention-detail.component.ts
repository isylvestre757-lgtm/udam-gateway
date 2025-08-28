import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IServiceOffertConvention } from '../service-offert-convention.model';

@Component({
  selector: 'jhi-service-offert-convention-detail',
  templateUrl: './service-offert-convention-detail.component.html',
})
export class ServiceOffertConventionDetailComponent implements OnInit {
  serviceOffertConvention: IServiceOffertConvention | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ serviceOffertConvention }) => {
      this.serviceOffertConvention = serviceOffertConvention;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
