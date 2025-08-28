// import { DatePipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { HttpResponse } from '@angular/common/http';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { FormBuilder } from '@angular/forms';
import { combineLatest } from 'rxjs';
import { ConventionService } from 'app/entities/convention/service/convention.service';
import { IInfosPrestataire } from 'app/shared/model/infos-prestataire';

@Component({
  templateUrl: './prestataire.component.html',
})
export class PrestataireComponent implements OnInit {
  @Output() convention?: IInfosPrestataire;
  @Output() clickevent = new EventEmitter<string>();
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  codeTypePrestataire = '';
  structuresSoins?: IInfosPrestataire[];
  structuresSoin?: IInfosPrestataire;

  constructor(
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal,
    protected fb: FormBuilder,
    protected conventionService: ConventionService,
    private stateStorageService: StateStorageService,
    public activeModal: NgbActiveModal
  ) {}
  loadPage(): void {
    this.isLoading = true;
    // const pageToLoad: number = page ?? this.page ?? 1;
    this.codeTypePrestataire = '';
    this.conventionService
      .findPrestataire(this.stateStorageService.getUserInfos().idStructure ?? 0, this.codeTypePrestataire)
      .subscribe((res: HttpResponse<IInfosPrestataire[]>) => {
        if (res.body !== null) {
          if (res.body !== undefined && res.body !== null) {
            this.structuresSoins = res.body;
          }
        }
      });
  }

  ngOnInit(): void {
    this.loadPage();
  }

  close(): void {
    this.activeModal.dismiss('Cross click');
    this.activeModal.dismiss('Succès');
  }

  ChoisirPrestataire(ad: IInfosPrestataire): void {
    this.convention = ad;
    this.clickevent.emit('Succès');

    console.log(ad);
    this.close();
  }

  trackId(index: number, item: IInfosPrestataire): number {
    return item.id!;
  }

  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  protected handleNavigation(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page');
      const pageNumber = page !== null ? +page : 1;
      const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        this.loadPage();
      }
    });
  }

  protected onSuccess(data: IInfosPrestataire[] | null): void {
    this.structuresSoins = data ?? [];
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}
