import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subject, Subscription } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { IPaquetSoin, PaquetSoin } from '../paquet-soin.model';
import { PaquetSoinService } from '../service/paquet-soin.service';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { combineLatest } from 'rxjs';
import { IInfosPaquetSoin, InfosPaquetSoin } from 'app/shared/model/infos-paquet-soin.model';
import { IInfosPaquetSoinUnitePrestation } from 'app/shared/model/infos-paquet-soin-unite-prestation.model';
import { IPaquetSoinUnitePrestation } from 'app/entities/paquet-soin-service-offert/paquet-soin-unite-prestation.model';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { debounceTime } from 'rxjs/operators';
import { PaquetSoinUnitePrestationService } from 'app/entities/paquet-soin-service-offert/service/paquet-soin-unite-prestation.service';
import Swal from 'sweetalert2';
import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';

@Component({
  selector: 'jhi-paquet-soin-update',
  templateUrl: './paquet-soin-update.component.html',
  styleUrls: ['./paquet-soin-update.scss'],
})
export class PaquetSoinUpdateComponent implements OnInit {
  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  libelle?: string;
  isSaving = false;

  infosPaquetSoin!: IInfosPaquetSoin;
  title!: string;
  niveauUnite?: string | null;
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  taux?: number = 0;

  error: any;
  success: any;
  eventSubscriber!: Subscription;
  routeData: any;
  links: any;

  previousPage: any;
  reverse: any;
  allItemsSelected = false;
  nbreService!: string;
  firstPagin = 0;
  typeStructureId!: any;
  structureId!: any;
  unitePrestationsByPaquetSoins!: any[];

  //listUnites?: IInfosPaquetSoinUnitePrestation[] = [];

  errorsMsg?: string;
  filteredUnites?: IInfosPaquetSoinUnitePrestation[]; // Les données filtrées basées sur la saisie de l'utilisateur

  // unitePrestationsExclus!: IExclusionService[];

  editForm = this.fb.group({
    id: [],
    code: [null, [Validators.required]],
    libelle: [null, [Validators.required]],
    taux: [null, [Validators.required]],
    // dateEnregistrement: [],
    dateInsert: [],
    userId: [],
    typeStructureId: [],
    structureId: [],
  });

  constructor(
    protected paquetSoinUnitePrestationService: PaquetSoinUnitePrestationService,
    private stateStorageService: StateStorageService,
    protected paquetSoinService: PaquetSoinService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected fb: FormBuilder
  ) {}

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(5000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }
  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  validation(): boolean {
    if (this.infosPaquetSoin.code === undefined || this.infosPaquetSoin.code === null || this.infosPaquetSoin.code?.trim() === '') {
      return false;
    }
    if (
      this.infosPaquetSoin.libelle === undefined ||
      this.infosPaquetSoin.libelle === null ||
      this.infosPaquetSoin.libelle?.trim() === ''
    ) {
      return false;
    }
    if (this.taux === undefined || this.taux === null || this.taux === 0) {
      return false;
    }
    if (
      this.infosPaquetSoin.unitePrestationsChoisis?.length === undefined ||
      this.infosPaquetSoin.unitePrestationsChoisis?.length === null ||
      this.infosPaquetSoin.unitePrestationsChoisis?.length === 0
    ) {
      return false;
    }
    this.infosPaquetSoin.code = this.infosPaquetSoin.code?.trim();
    this.infosPaquetSoin.libelle = this.infosPaquetSoin.libelle?.trim();
    return true;
  }

  validationUnitePrestationChoisis(): boolean {
    if (this.infosPaquetSoin.unitePrestationsChoisis !== undefined) {
      if (this.taux === undefined || this.taux < 0 || this.taux > 100 || this.taux === null || !Number.isInteger(Number(this.taux))) {
        this.afficheMessage('Vous devez donner les taux de prise en charge (compris entre 0 et 100).', 'danger');
        return false;
      } else {
        this.infosPaquetSoin.unitePrestationsChoisis.forEach(e => {
          e.tauxCouverture = this.taux;
        });
      }
    }

    return true;
  }

  loadPage(page?: number): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.paquetSoinService
      .queryServices({
        page: pageToLoad - 1,
        size: 100,
        // size: 5,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IInfosPaquetSoinUnitePrestation[]>) => {
          this.isLoading = false;
          console.log('loy def fi ', res.body);

          this.onSuccess(res.body, res.headers, pageToLoad);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  add(event: any, serv: any): void {
    if (event.target.checked === true) {
      serv.isChecked = true;
      if (this.infosPaquetSoin.unitePrestationsChoisis !== undefined) {
        serv.uniteId = serv.id;
        this.infosPaquetSoin.unitePrestationsChoisis.push(serv);
      }
    } else {
      this.allItemsSelected = false;
      if (this.infosPaquetSoin.unitePrestationsChoisis !== undefined) {
        for (let i = 0; i < this.infosPaquetSoin.unitePrestationsChoisis.length; i++) {
          if (this.infosPaquetSoin.unitePrestationsChoisis[i].uniteId === serv.id) {
            serv.isChecked = false;
            this.infosPaquetSoin.unitePrestationsChoisis.splice(i, 1);
            break;
          }
        }
      }
    }
  }

  ngOnInit(): void {
    this.initMessage();
    this.niveauUnite = null;
    this.infosPaquetSoin = new InfosPaquetSoin();
    this.infosPaquetSoin.infosPaquetSoinUnitePrestation = [];
    this.infosPaquetSoin.unitePrestationsChoisis = [];
    this.typeStructureId = this.stateStorageService.getUserInfos().idTypeStructure;
    this.structureId = this.stateStorageService.getUserInfos().idStructure;

    this.activatedRoute.data.subscribe(({ paquetSoin }) => {
      this.updateForm(paquetSoin);
      if (paquetSoin.id !== undefined && paquetSoin.id !== null) {
        this.title = ' Modification : ';

        this.paquetSoinUnitePrestationService
          .queryUnitePrestationsByPaquetSoins(paquetSoin.id)
          .subscribe((res: HttpResponse<IPaquetSoinUnitePrestation[]>) => {
            if (res.body !== null) {
              if (res.body !== undefined && res.body !== null) {
                this.infosPaquetSoin.unitePrestationsChoisis = res.body;
                this.infosPaquetSoin.id = paquetSoin.id;
                this.infosPaquetSoin.code = paquetSoin.code;
                this.infosPaquetSoin.libelle = paquetSoin.libelle;

                this.taux = res.body[0].tauxCouverture;
              }
            }
            this.handleNavigation();
          });
      } else {
        this.title = 'Ajout paquet de bénéfice';
        this.errorsMsg = 'Veuillez rechercher les unités de prestation par niveau.';
        //this.handleNavigation();
      }
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    // Actualisation Taux

    if (this.validationUnitePrestationChoisis()) {
      this.isSaving = true;
      const paquetSoin = this.createFromForm();
      if (paquetSoin.id !== undefined) {
        if (
          this.infosPaquetSoin.infosPaquetSoinUnitePrestation !== undefined &&
          this.infosPaquetSoin.unitePrestationsChoisis?.length !== undefined &&
          this.infosPaquetSoin.unitePrestationsChoisis?.length !== null &&
          this.infosPaquetSoin.unitePrestationsChoisis?.length !== 0
        ) {
          for (const serv of this.infosPaquetSoin.infosPaquetSoinUnitePrestation) {
            for (const servChoisi of this.infosPaquetSoin.unitePrestationsChoisis) {
              if (serv.id === servChoisi.uniteId) {
                serv.isChecked = true;
                servChoisi.tauxCouverture = this.taux;
              }
            }
          }
        }

        this.infosPaquetSoin.userUpdateId = this.stateStorageService.getUserInfos().id;
        this.infosPaquetSoin.userInsertId = this.stateStorageService.getUserInfos().id;
        this.infosPaquetSoin.typeStructureId = this.stateStorageService.getUserInfos().idTypeStructure;
        this.infosPaquetSoin.structureId = this.stateStorageService.getUserInfos().idStructure;
        this.infosPaquetSoin.taux = this.taux;

        this.subscribeToSaveResponse(this.paquetSoinService.update(this.infosPaquetSoin));
      } else {
        this.infosPaquetSoin.userInsertId = this.stateStorageService.getUserInfos().id;
        this.infosPaquetSoin.typeStructureId = this.stateStorageService.getUserInfos().idTypeStructure;
        this.infosPaquetSoin.structureId = this.stateStorageService.getUserInfos().idStructure;
        this.infosPaquetSoin.taux = this.taux;
        this.subscribeToSaveResponse(this.paquetSoinService.create(this.infosPaquetSoin));
      }
    }
  }

  trackId(index: number, item: IPaquetSoin): number {
    return item.id!;
  }

  onUniteInputChange(inputValue: any): void {
    console.log('inputValue', inputValue);
    if (inputValue) {
      // Filtrer les unités en fonction de la saisie
      this.filteredUnites = this.infosPaquetSoin.infosPaquetSoinUnitePrestation!.filter(unite =>
        unite.unite!.toLowerCase().includes(inputValue.toLowerCase())
      );
    } else {
      // Réinitialiser la liste si l'entrée est vide
      this.filteredUnites = this.infosPaquetSoin.infosPaquetSoinUnitePrestation;
      console.log('dans le else', this.filteredUnites);
    }
  }

  loadNiveau(page?: number): void {
    //const page = params.get('page');
    const pageNumber = page !== null ? +page! : 1;
    if (this.niveauUnite !== null && this.niveauUnite !== undefined) {
      if (this.niveauUnite.toLocaleUpperCase().trim() === 'PS') {
        this.paquetSoinService.queryServicesUnitePS().subscribe(res => {
          if (res.body) {
            this.onSuccess(res.body, res.headers, pageNumber);
          }
        });
      }

      if (this.niveauUnite.toLocaleUpperCase().trim() === 'CS') {
        this.paquetSoinService.queryServicesUniteCS().subscribe(res => {
          if (res.body) {
            this.onSuccess(res.body, res.headers, pageNumber);
          }
        });
      }

      if (this.niveauUnite.toLocaleUpperCase().trim() === 'EPS') {
        this.paquetSoinService.queryServicesUniteEPS().subscribe(res => {
          if (res.body) {
            this.onSuccess(res.body, res.headers, pageNumber);
          }
        });
      }

      if (this.niveauUnite === null || this.niveauUnite === undefined) {
        this.loadPage();
      }
      // console.log('List unité', this.listUnites);
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IPaquetSoin>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      () => this.onSaveSuccess(),
      () => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    if (this.infosPaquetSoin?.id !== undefined) {
      Swal.fire('Succès', 'Modification paquet de bénéfice effectué avec succès', 'success').then(() => {
        this.previousState();
      });
    } else {
      Swal.fire('Succès', 'Ajout paquet de bénéfice effectué avec succès', 'success').then(() => {
        this.previousState();
      });
    }
    /*  setTimeout(() => {
      this.previousState();
    }, 1000); */
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(paquetSoin: IPaquetSoin): void {
    this.editForm.patchValue({
      id: paquetSoin.id,
      code: paquetSoin.code,
      libelle: paquetSoin.libelle,

      //  dateEnregistrement: paquetSoin.dateEnregistrement,
      dateInsert: paquetSoin.dateInsert,
      userId: paquetSoin.userId,
      typeStructureId: paquetSoin.typeStructureId,
      structureId: paquetSoin.structureId,
    });
  }

  protected createFromForm(): IPaquetSoin {
    return {
      ...new PaquetSoin(),
      id: this.editForm.get(['id'])!.value,
      code: this.editForm.get(['code'])!.value,
      libelle: this.editForm.get(['libelle'])!.value,
      // dateEnregistrement: this.editForm.get(['dateEnregistrement'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value,
      userId: this.editForm.get(['userId'])!.value,
      typeStructureId: this.editForm.get(['typeStructureId'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
    };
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
      const defaultSort = 'id,asc';
      const sort = defaultSort.split(',');
      // const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        this.loadPage(pageNumber);
      }
    });
  }

  protected onSuccess(data: IInfosPaquetSoinUnitePrestation[] | null, headers: HttpHeaders, page?: number): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;

    this.infosPaquetSoin.infosPaquetSoinUnitePrestation = data ?? [];
    this.filteredUnites = this.infosPaquetSoin.infosPaquetSoinUnitePrestation;
    console.log(data);

    if (
      this.infosPaquetSoin.unitePrestationsChoisis?.length !== undefined &&
      this.infosPaquetSoin.unitePrestationsChoisis?.length !== null &&
      this.infosPaquetSoin.unitePrestationsChoisis?.length !== 0
    ) {
      for (const serv of this.infosPaquetSoin.infosPaquetSoinUnitePrestation) {
        for (const servChoisi of this.infosPaquetSoin.unitePrestationsChoisis) {
          if (serv.id === servChoisi.uniteId) {
            serv.isChecked = true;
            serv.tauxCouverture = servChoisi.tauxCouverture;
            serv.dureePlafond = servChoisi.dureePlafond;
            serv.plafondActe = servChoisi.plafondActe;
            serv.plafondParPeriode = servChoisi.plafondParPeriode;
          }
        }
      }
    }

    this.ngbPaginationPage = this.page!;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}
