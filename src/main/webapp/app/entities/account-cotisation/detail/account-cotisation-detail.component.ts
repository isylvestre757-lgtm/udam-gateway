import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IAccountCotisation } from '../account-cotisation.model';

@Component({
  selector: 'jhi-account-cotisation-detail',
  templateUrl: './account-cotisation-detail.component.html',
})
export class AccountCotisationDetailComponent implements OnInit {
  accountCotisation: IAccountCotisation | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ accountCotisation }) => {
      this.accountCotisation = accountCotisation;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
