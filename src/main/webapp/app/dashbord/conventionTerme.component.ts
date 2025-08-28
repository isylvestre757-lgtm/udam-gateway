import { Component, OnInit } from '@angular/core';
import { JhiAlertService, JhiParseLinks } from 'ng-jhipster';
import * as moment from 'moment';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { Subscription } from 'rxjs';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { IConvention } from 'app/entities/convention/convention.model';
import { ConventionService } from 'app/entities/convention/service/convention.service';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { Router } from '@angular/router';
import { BeneficiaireService } from 'app/entities/beneficiaireAjour/service/beneficiaire.service';
import { AdhesionService } from 'app/entities/adhesion/service/adhesion.service';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { CategorieTBService } from 'app/entities/type-beneficiaire/service/categorieTB.service';
import { ICategorieTB } from 'app/shared/model/categorie-tb.model';
@Component({
  selector: 'jhi-convention-terme',
  templateUrl: './conventionTerme.component.html',
  styleUrls: ['./conventionTerme.component.scss'],
})
export class ConventionTermeComponent implements OnInit {
  isLoading = false;
  conventions?: IConvention[];
  listTypeBenef?: ITypeBeneficiaire[] = [];
  listTypeBenefLibelle?: string[] = [];
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  motCles!: string;
  nbreBeneficiaire: any;
  nbreBeneficiaireN: any;
  nbreGroupe: any;
  nbreFamille: any;
  nbreVillge: any;
  forfait: any;
  acte: any;
  nbClassique: any = 0;
  nbBsf: any = 0;
  nbAutre: any = 0;
  categorieTBsList?: ICategorieTB[] = [];

  idBsf?: number;
  idClassique?: number;

  constructor(
    //protected conventionTermeService: conventionTermeService,
    protected conventionService: ConventionService,
    protected router: Router,
    protected jhiparseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected stateStorageService: StateStorageService
  ) {}

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.conventionService
      .findconvtermine({
        structureAssureurId: this.stateStorageService.getUserInfos().idStructure,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
      })
      .subscribe((res: HttpResponse<IConvention[]>) => {
        //console.log('res', res);
        this.isLoading = false;
        if (res.body) {
          this.conventions = res.body;
          console.log('  this.conventions', this.conventions);
        }
      });
  }

  trackId(index: number, item: IConvention): number {
    return item.id!;
  }
}
