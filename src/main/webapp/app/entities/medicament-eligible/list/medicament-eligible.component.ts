import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Observable } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { IMedicamentEligible } from '../medicament-eligible.model';

import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { MedicamentEligibleService } from '../service/medicament-eligible.service';
import { MedicamentEligibleDeleteDialogComponent } from '../delete/medicament-eligible-delete-dialog.component';
import { JhiAlertService, JhiParseLinks } from 'ng-jhipster';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IMedicament } from 'app/shared/model/medicament.model';

@Component({
  selector: 'jhi-medicament-eligible',
  templateUrl: './medicament-eligible.component.html',
})
export class MedicamentEligibleComponent implements OnInit {
  medicamentEligibles?: IMedicamentEligible[];
  medicament?: IMedicament;
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  id_structure_connect?: number;
  ngbPaginationPage = 1;
  isSaving!: boolean;
  arrayBuffer: any;
  file!: File;
  gestionnaire?: IStructure;
  TypeAssureur!: ITypeStructure;
  mediId: number | undefined;

  constructor(
    protected medicamentEligibleService: MedicamentEligibleService,
    protected activatedRoute: ActivatedRoute,
    protected stateStorageService: StateStorageService,
    protected router: Router,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected modalService: NgbModal
  ) {}

  incomingfile(event: any): void {
    this.file = event.target.files[0];
  }

  /* saveMany(): void {
    this.isSaving = true;
    if (typeof this.file !== 'undefined') {
      const fileReader = new FileReader();
      fileReader.onload = e => {
        this.arrayBuffer = fileReader.result;
        const data = new Uint8Array(this.arrayBuffer);
        const arr: string[] = [];
        for (let i = 0; i !== data.length; ++i) {
          arr[i] = String.fromCharCode(data[i]);
        }
        // for(var i = 1; i != arr.length; ++i)console.log(arr[i]);
        const bstr = arr.join('');
        //const workbook = XLSX.read(bstr, { type: 'binary' });
        const first_sheet_name = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[first_sheet_name];
        const h: any[] = this.get_header_row(worksheet);
        if (
          h.length === 9 &&
          h[0] === 'nomCommercial' &&
          h[1] === 'dci' &&
          h[2] === 'dosage' &&
          h[3] === 'formePharmaceutique' &&
          h[4] === 'presentation' &&
          h[5] === 'prixPublic' &&
          h[6] === 'laboratoire' &&
          h[7] === 'numAutorisation' &&
          h[8] === 'dateAutorisation'
        ) {
          /* const datas: Array<any> = XLSX.utils.sheet_to_json(worksheet, { raw: true });
                for (const d of datas) {
                    const nom: INomenclature = {
                        id: d.nomenclature,
                        libelle: null,
                        code: null
                    };
                    const med: IMedicament = {
                        id: null,
                        libelle: d.libelle,
                        code: d.code,
                        nomenclature: nom
                    };
                  this.subscribeToSaveResponse(this.medicamentService.create(med));
                } */
  /*  const datas: Array<IMedicamentEligible> = XLSX.utils.sheet_to_json(worksheet, { raw: true });
          for (const med of datas) {
            // console.log(med.code_nomenclature+" "+med.libelle_nomenclature);
            this.subscribeToSaveResponse(this.medicamentEligibleService.create(med));
          }
          this.loadPage();
          this.jhiAlertService.success('Enregistrement effectué avec succès.', null);
        } else if (
          h.length !== 9 ||
          h[0] !== 'nomCommercial' ||
          h[1] !== 'dci' ||
          h[2] !== 'dosage' ||
          h[3] !== 'formePharmaceutique' ||
          h[4] !== 'presentation' ||
          h[5] !== 'prixPublic' ||
          h[6] !== 'laboratoire' ||
          h[7] !== 'numAutorisation' ||
          h[8] !== 'dateAutorisation'
        ) {
          this.jhiAlertService.error(
            'Fichier invalide, il doit avoir neuf (09) colonnes (nomCommercial, dci, dosage, formePharmaceutique, presentation, prixPublic, laboratoire, numAutorisation, dateAutorisation)',
            null
          );
        }
      };
      fileReader.readAsArrayBuffer(this.file);
    } else {
      this.jhiAlertService.error('Veuillez charger un fichier excel.', null);
    }
    this.isSaving = false;
  }*/

  /* get_header_row(sheet: any): any {
    const headers = [];
    const range = XLSX.utils.decode_range(sheet['!ref']);
    const R = range.s.r;
    let C = 0;
    for (C = range.s.c; C <= range.e.c; ++C) {
      const cell = sheet[XLSX.utils.encode_cell({ c: C, r: R })];
      let hdr = `UNKNOWN ${C}`;
      if (cell) {
        hdr = (<any>XLSX.utils).format_cell(cell);
      }
      headers.push(hdr);
    }
    return headers;
  }*/

  /* loadAll() {
    this.medicamentEligibleService
        .query({
            page: this.page - 1,
            size: this.itemsPerPage,
            sort: this.sort()
        })
        .subscribe(
            (res: HttpResponse<IMedicament[]>) => this.paginateMedicaments(res.body, res.headers),
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    this.isSaving = false;
}*/

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.medicamentEligibleService
      .query({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IMedicamentEligible[]>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  ngOnInit(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure à afficher
    this.handleNavigation();
  }

  trackId(index: number, item: IMedicamentEligible): number {
    return item.id!;
  }

  delete(medicamentEligible: IMedicamentEligible): void {
    const modalRef = this.modalService.open(MedicamentEligibleDeleteDialogComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.medicamentEligible = medicamentEligible;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadPage();
      }
    });
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IMedicamentEligible>>): void {
    result.subscribe(
      (res: HttpResponse<IMedicamentEligible>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    // this.isSaving = false;
    // this.previousState();
    this.loadPage();
  }

  protected onSaveError(): void {
    // this.isSaving = false;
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
        this.loadPage(pageNumber, true);
      }
    });
  }

  protected onSuccess(data: IMedicamentEligible[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/medicament-eligible'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.medicamentEligibles = data ?? [];

    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}
