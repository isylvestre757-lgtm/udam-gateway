import { IFactureIndividuel } from './../../../shared/model/facture-individuel.model';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FactIndivGenService } from '../service/fact-indiv-gen.service';
import { ITEMS_PER_PAGE } from '../../../config/pagination.constants';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { StateStorageService } from '../../../core/auth/state-storage.service';
import { IFactureIndivPdf } from 'app/shared/model/facture-indiv-pdf.model';

@Component({
  selector: 'jhi-fact-indiv-gen-detail',
  templateUrl: './fact-indiv-gen-detail.component.html',
})
export class FactIndivGenDetailComponent implements OnInit {
  factIndiv: IFactureIndividuel | null = null;
  detailFactureIndiv?: IFactureIndivPdf;
  //detailFactureIndiv?: IFactureIndivPdf | null;
  isLoading = false;
  links: any;
  previousPage: any;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  reverse: any;
  montantTot?: number;

  constructor(
    protected factureIndivGenService: FactIndivGenService,
    private stateStorageService: StateStorageService,
    protected activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ factIndivGen }) => {
      this.factIndiv = factIndivGen;
      this.getDetailFacture();
    });
  }

  getDetailFacture(): void {
    console.log('this.factIndiv?.pointPrestationId', this.factIndiv?.pointPrestationId);
    if (this.factIndiv?.id) {
      this.factureIndivGenService.getDetailFacture(this.factIndiv?.id).subscribe(
        (res: HttpResponse<IFactureIndividuel>) => {
          this.isLoading = false;
          if (res.body) {
            this.detailFactureIndiv = res.body;
            console.log('this.detailFactureIndiv ', this.detailFactureIndiv);
            console.log('this.detailFactureIndivPresta.prestation ', this.detailFactureIndiv.prestations);
            console.log('this.detailFactureIndivforfait.forfait ', this.detailFactureIndiv.forfaits);
          }
        },
        (res: HttpErrorResponse) => {
          this.isLoading = false;
          this.onError();
        }
      );
    }
  }

  previousState(): void {
    window.history.back();
  }
  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}
