import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Observable, Subject, Subscription } from 'rxjs';
import { debounceTime, finalize } from 'rxjs/operators';

import { IForfait, Forfait } from '../forfait.model';
import { ForfaitService } from '../service/forfait.service';
import { NgbAlert, NgbModal, NgbModalRef, NgbNav, NgbNavChangeEvent, NgbNavContent, NgbNavLink } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { AccountService } from 'app/core/auth/account.service';
import { IMedicament } from 'app/shared/model/medicament.model';
import { JhiAlertService, JhiEventManager, JhiParseLinks } from 'ng-jhipster';
import { IPrestation } from '../prestation.model';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import dayjs from 'dayjs';
import { IInfosForfaitMedicament, InfosForfaitMedicament } from '../infos-forfait-medicament.model';
import { IInfosForfait, InfosForfait } from 'app/shared/model/infos-forfait.model';
import { IForfaitMedicament } from '../forfait-medicament.model';
import { IForfaitPrestation } from '../forfait-prestation.model';
import { IInfosForfaitPrestation, InfosForfaitPrestation } from '../infos-forfait-prestation.model';

@Component({
  selector: 'jhi-forfait-update',
  templateUrl: './forfait-update.component.html',
  styleUrls: ['../forfait.scss'],
})
export class ForfaitUpdateComponent implements OnInit {
  forfait!: IForfait;
  isSaving?: boolean;
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page!: number;
  page1!: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  ngbPaginationPage2 = 1;
  title!: string;
  id_structure_connect?: number;
  id_typeStructure_connect?: number;
  userInsert: any;

  currentAccount: any;
  // medicaments!: IMedicament[];
  prestations!: IPrestation[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  queryCount: any;
  allItemsSelected = false;
  firstPagin = 0;

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  // medicamentsChoisis!: any[];

  infosForfait!: IInfosForfait;
  filterForfaitsP?: IInfosForfaitPrestation[]; // Les données filtrées basées sur la saisie de l'utilisateur
  filterForfaitsM?: IInfosForfaitMedicament[]; // Les données filtrées basées sur la saisie de l'utilisateur
  originalMedicamentList: IInfosForfaitMedicament[] = [];
  originalPrestationList: IInfosForfaitPrestation[] = [];

  previousPage: any;
  reverse: any;

  arrayBuffer: any;
  file!: File;

  active: any;
  libelleP?: string;
  libelleM?: string;
  editForm = this.fb.group({
    id: [],
    code: [],
    libelle: [null, [Validators.minLength(3)]],
    ticketModerateur: [],
    tiersPayant: [],
    taux: [],
    etat: [],
    statut: [],
    structureId: [],
    typeStructureId: [],
    userInsert: [],
    dateInsert: [],
    userUpdateId: [],
    dateUpdate: [],
  });

  constructor(
    protected forfaitService: ForfaitService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder,
    private stateStorageService: StateStorageService,
    protected router: Router,
    protected modalService: NgbModal,
    protected accountService: AccountService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected eventManager: JhiEventManager
  ) {
    this.prestations = [];
    // this.medicaments = [];
    this.itemsPerPage = ITEMS_PER_PAGE;
    this.page = 0;
    this.links = {
      last: 0,
    };
    this.predicate = 'id';
    this.ascending = true;
  }

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(1000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }

  addMedicaments(event: any, medoc: any): void {
    if (event.target.checked === true) {
      medoc.isChecked = true;

      if (this.infosForfait.medicamentsChoisis !== undefined) {
        medoc.medicamentId = medoc.id;
        this.infosForfait.medicamentsChoisis.push(medoc);
      }
    } else {
      this.allItemsSelected = false;
      if (this.infosForfait.medicamentsChoisis !== undefined) {
        for (let i = 0; i < this.infosForfait.medicamentsChoisis.length; i++) {
          if (this.infosForfait.medicamentsChoisis[i].medicamentId === medoc.id) {
            medoc.isChecked = false;
            this.infosForfait.medicamentsChoisis.splice(i, 1);
            break;
          }
        }
      }
    }
  }

  addPrestations(event: any, presta: any): void {
    if (event.target.checked === true) {
      presta.isChecked = true;
      if (this.infosForfait.prestationsChoisis !== undefined) {
        presta.prestationId = presta.id;
        this.infosForfait.prestationsChoisis.push(presta);
      }
    } else {
      this.allItemsSelected = false;
      if (this.infosForfait.prestationsChoisis !== undefined) {
        for (let i = 0; i < this.infosForfait.prestationsChoisis.length; i++) {
          if (this.infosForfait.prestationsChoisis[i].prestationId === presta.id) {
            presta.isChecked = false;
            this.infosForfait.prestationsChoisis.splice(i, 1);
            break;
          }
        }
      }
    }
  }

  ngOnInit(): void {
    this.initMessage();
    this.infosForfait = new InfosForfait();
    this.infosForfait.infosForfaitMedicament = [];
    this.infosForfait.medicamentsChoisis = [];
    this.infosForfait.infosForfaitPrestation = [];
    this.infosForfait.prestationsChoisis = [];
    this.originalMedicamentList = [];
    this.originalPrestationList = [];
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    this.id_typeStructure_connect = this.stateStorageService.getUserInfos().idTypeStructure;
    this.userInsert = this.stateStorageService.getUserInfos().id;
    this.activatedRoute.data.subscribe(({ forfait }) => {
      this.updateForm(forfait);
      if (forfait.id !== undefined && forfait.id !== null) {
        this.title = ' Modification  du forfait: ';
        this.forfaitService.queryMedicamentsByForfait(forfait.id).subscribe((res: HttpResponse<IForfaitMedicament[]>) => {
          if (res.body !== null) {
            if (res.body !== undefined && res.body !== null) {
              this.infosForfait.medicamentsChoisis = res.body;
              this.infosForfait.id = forfait.id;
              this.infosForfait.code = forfait.code;
              this.infosForfait.libelle = forfait.libelle;
              this.infosForfait.etat = forfait.etat;
              this.infosForfait.statut = forfait.statut;
              this.infosForfait.montant = forfait.montant;
              //  this.infosForfait.tiersPayant = forfait.tiersPayant;
              //   this.infosForfait.ticketModerateur = forfait.ticketModerateur;
              this.infosForfait.taux = forfait.taux;
            }
          }
          this.handleNavigation();
        });

        this.forfaitService.queryPrestationsByForfait(forfait.id).subscribe((res: HttpResponse<IForfaitPrestation[]>) => {
          if (res.body !== null) {
            if (res.body !== undefined && res.body !== null) {
              this.infosForfait.prestationsChoisis = res.body;
              this.infosForfait.id = forfait.id;
              this.infosForfait.code = forfait.code;
              this.infosForfait.libelle = forfait.libelle;
              this.infosForfait.etat = forfait.etat;
              this.infosForfait.statut = forfait.statut;
              this.infosForfait.montant = forfait.montant;
              // this.infosForfait.tiersPayant = forfait.tiersPayant;
              // this.infosForfait.ticketModerateur = forfait.ticketModerateur;
              this.infosForfait.taux = forfait.taux;
            }
          }
          this.handleNavigationP();
        });
      } else {
        this.title = " Ajout d'un forfait";
        this.handleNavigation();
        this.handleNavigationP();
      }
    });
    this.getAllMedicament();
    this.getAllPrestation();
  }

  previousState(): void {
    window.history.back();
  }

  changePageSuivante(tab: NgbNav): void {
    tab.select('infos-forfait');
  }

  onNavChange(changeEvent: NgbNavChangeEvent): void {
    /*   if (changeEvent.nextId === 3) {
      changeEvent.preventDefault();
    } */
  }

  getAllMedicament(): void {
    this.forfaitService.queryAllMedicaments().subscribe(
      (res: HttpResponse<IInfosForfaitMedicament[]>) => {
        this.originalMedicamentList = res.body!;
      },
      () => {
        this.onError();
      }
    );
  }

  getAllPrestation(): void {
    this.forfaitService.queryAllPrestations().subscribe(
      (res: HttpResponse<IInfosForfaitPrestation[]>) => {
        this.originalPrestationList = res.body!;
      },
      () => {
        this.onError();
      }
    );
  }

  loadPage(page?: number): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.forfaitService
      .queryMedicaments({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 5,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IInfosForfaitMedicament[]>) => {
          this.isLoading = false;
          this.onSuccessMe(res.body, res.headers, pageToLoad);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  loadPagePrestation(page?: number): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.forfaitService
      .queryPrestations({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 5,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IInfosForfaitPrestation[]>) => {
          this.isLoading = false;
          this.onSuccessPres(res.body, res.headers, pageToLoad);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  onPrestationInputChange(inputValue: any): void {
    if (inputValue) {
      // Filtrer les unités en fonction de la saisie
      this.filterForfaitsP = this.originalPrestationList.filter(prestation =>
        prestation.libelle!.toLowerCase().includes(inputValue.toLowerCase())
      );
    } else {
      // Réinitialiser la liste si l'entrée est vide
      this.filterForfaitsP = this.infosForfait.infosForfaitPrestation;
    }
  }

  onMedicamentInputChange(inputValue: any): void {
    if (inputValue) {
      // Filtrer les unités en fonction de la saisie
      this.filterForfaitsM = this.originalMedicamentList.filter(medicament =>
        medicament.nomCommercial!.toLowerCase().includes(inputValue.toLowerCase())
      );
    } else {
      // Réinitialiser la liste si l'entrée est vide
      this.filterForfaitsM = this.infosForfait.infosForfaitMedicament;
    }
  }

  save3(): void {
    this.isSaving = true;
    this.infosForfait.structureId = this.id_structure_connect;
    this.infosForfait.typeStructureId = this.id_typeStructure_connect;
    this.infosForfait.userInsert = this.userInsert;
    this.infosForfait.userUpdateId = this.userInsert;
    this.infosForfait.etat = true;
    if (
      this.infosForfait?.montant !== null &&
      this.infosForfait?.montant !== undefined &&
      this.infosForfait?.taux !== null &&
      this.infosForfait?.taux !== undefined
    ) {
      //tiers payant part de l'assureur
      this.infosForfait.tiersPayant = (this.infosForfait.montant * this.infosForfait.taux) / 100;
      //ticket modérateur part de modérateur
      this.infosForfait.ticketModerateur = this.infosForfait.montant - this.infosForfait.tiersPayant;
      console.log(
        ' this.tiersPayant',
        this.infosForfait.tiersPayant,
        'this.infosForfait.ticketModerateur',
        this.infosForfait.ticketModerateur
      );
    }

    const forfait = this.createFromForm();

    if (forfait.id !== undefined) {
      if (
        this.infosForfait.infosForfaitMedicament !== undefined &&
        this.infosForfait.medicamentsChoisis?.length !== undefined &&
        this.infosForfait.medicamentsChoisis?.length !== null &&
        this.infosForfait.medicamentsChoisis?.length !== 0
      ) {
        for (const serv of this.infosForfait.infosForfaitMedicament) {
          for (const servChoisi of this.infosForfait.medicamentsChoisis) {
            if (serv.id === servChoisi.medicamentId) {
              serv.isChecked = true;
            }
          }
        }
      }

      if (
        this.infosForfait.infosForfaitPrestation !== undefined &&
        this.infosForfait.prestationsChoisis?.length !== undefined &&
        this.infosForfait.prestationsChoisis?.length !== null &&
        this.infosForfait.prestationsChoisis?.length !== 0
      ) {
        for (const serv of this.infosForfait.infosForfaitPrestation) {
          for (const servChoisi of this.infosForfait.prestationsChoisis) {
            if (serv.id === servChoisi.prestationId) {
              serv.isChecked = true;
            }
          }
        }
      }

      this.infosForfait.userUpdateId = this.stateStorageService.getUserInfos().id;
      this.infosForfait.userInsert = this.stateStorageService.getUserInfos().id;
      console.log('this.infosForfait === ', this.infosForfait);
      this.subscribeToSaveResponse(this.forfaitService.update(this.infosForfait));
    } else {
      this.infosForfait.userInsert = this.stateStorageService.getUserInfos().id;
      this.infosForfait.userUpdateId = this.stateStorageService.getUserInfos().id;
      this.infosForfait.userInsert = this.stateStorageService.getUserInfos().id;
      this.infosForfait.userUpdateId = this.stateStorageService.getUserInfos().id;
      console.log('this.XXXXXXXXXXXX', this.infosForfait);
      this.subscribeToSaveResponse(this.forfaitService.create(this.infosForfait));
    }
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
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

  protected handleNavigationP(): void {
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
        this.loadPagePrestation(pageNumber);
      }
    });
  }

  protected onSuccessMe(data: IInfosForfaitMedicament[] | null, headers: HttpHeaders, page: number): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.infosForfait.infosForfaitMedicament = data ?? [];
    console.log('libelleM', this.libelleM);
    this.filterForfaitsM = this.infosForfait.infosForfaitMedicament;
    if (
      this.infosForfait.medicamentsChoisis?.length !== undefined &&
      this.infosForfait.medicamentsChoisis?.length !== null &&
      this.infosForfait.medicamentsChoisis?.length !== 0
    ) {
      for (const medoc of this.infosForfait.infosForfaitMedicament) {
        for (const medocChoisi of this.infosForfait.medicamentsChoisis) {
          if (medoc.id === medocChoisi.medicamentId) {
            medoc.isChecked = true;
          }
        }
      }
    }
    this.ngbPaginationPage = this.page;
  }

  protected onSuccessPres(data: IInfosForfaitPrestation[] | null, headers: HttpHeaders, page: number): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.infosForfait.infosForfaitPrestation = data ?? [];
    this.filterForfaitsP = this.infosForfait.infosForfaitPrestation;

    if (
      this.infosForfait.prestationsChoisis?.length !== undefined &&
      this.infosForfait.prestationsChoisis?.length !== null &&
      this.infosForfait.prestationsChoisis?.length !== 0
    ) {
      for (const presta of this.infosForfait.infosForfaitPrestation) {
        for (const prestaChoisi of this.infosForfait.prestationsChoisis) {
          if (presta.id === prestaChoisi.prestationId) {
            presta.isChecked = true;
          }
        }
      }
    }
    this.ngbPaginationPage2 = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
    this.ngbPaginationPage2 = this.page ?? 1;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IForfait>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      () => this.onSaveSuccess(),
      () => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    if (this.infosForfait?.id !== undefined) {
      this.afficheMessage('Modification Forfait effectuée avec succes.', 'success');
    } else {
      this.afficheMessage('Ajout Forfait effectué avec succes.', 'success');
    }
    setTimeout(() => {
      this.previousState();
    }, 1000);
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(forfait: IForfait): void {
    this.editForm.patchValue({
      id: forfait.id,
      code: forfait.code,
      libelle: forfait.libelle,
      ticketModerateur: forfait.ticketModerateur,
      tiersPayant: forfait.tiersPayant,
      taux: forfait.taux,
      etat: forfait.etat,
      statut: forfait.statut,
      structureId: forfait.structureId,
      typeStructureId: forfait.typeStructureId,
      userInsert: forfait.userInsert,
      dateInsert: forfait.dateInsert ? forfait.dateInsert.format(DATE_TIME_FORMAT) : null,
      userUpdateId: forfait.userUpdateId,
      dateUpdate: forfait.dateUpdate ? forfait.dateUpdate.format(DATE_TIME_FORMAT) : null,
    });
  }

  protected createFromForm(): IForfait {
    return {
      ...new Forfait(),
      id: this.editForm.get(['id'])!.value,
      code: this.editForm.get(['code'])!.value,
      libelle: this.editForm.get(['libelle'])!.value,
      ticketModerateur: this.editForm.get(['ticketModerateur'])!.value,
      tiersPayant: this.editForm.get(['tiersPayant'])!.value,
      taux: this.editForm.get(['taux'])!.value,
      etat: this.editForm.get(['etat'])!.value,
      statut: this.editForm.get(['statut'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      typeStructureId: this.editForm.get(['typeStructureId'])!.value,
      userInsert: this.editForm.get(['userInsert'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value,
    };
  }
}
