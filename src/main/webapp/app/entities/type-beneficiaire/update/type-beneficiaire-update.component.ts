import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpResponse, HttpHeaders } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subject, Subscription, combineLatest } from 'rxjs';
import { finalize, debounceTime, map } from 'rxjs/operators';
import { ITEMS_PER_PAGE } from '../../../config/pagination.constants';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IInfosTypeBeneficiaire, InfosTypeBeneficiaire } from '../../../shared/model/infos-type-beneficiaire.model';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import Swal from 'sweetalert2';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { TypeBeneficiairePaquetSoinService } from 'app/entities/type-beneficiaire-paquet-soin/service/type-beneficiaire-paquet-soin.service';
import { TypeBeneficiaireService } from '../service/type-beneficiaire.service';
import { IInfosTypeBeneficiairePaquetSoin } from 'app/shared/model/infos-type-beneficiaire-paquet-soin.model';
import { ITypeBeneficiairePaquetSoin } from 'app/entities/type-beneficiaire-paquet-soin/type-beneficiaire-paquet-soin.model';
import { ITypeBeneficiaire, TypeBeneficiaire } from '../type-beneficiaire.model';
import { ICategorieTB } from 'app/shared/model/categorie-tb.model';
import { CategorieTBService } from '../service/categorieTB.service';
import { PaquetSoinService } from 'app/entities/paquet-soin/service/paquet-soin.service';
import { AlertError } from 'app/shared/alert/alert-error.model';
import { IPaquetSoin } from 'app/entities/paquet-soin/paquet-soin.model';
import { userInfo } from 'os';
import { UserInfos } from 'app/shared/model/userInfos';

@Component({
  selector: 'jhi-type-beneficiaire-update',
  templateUrl: './type-beneficiaire-update.component.html',
  styleUrls: ['./type-beneficiaire-update.scss'],
})
export class TypeBeneficiaireUpdateComponent implements OnInit {
  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  isSaving = false;

  paquetSoinField?: IPaquetSoin;

  infosTypeBeneficiaire!: IInfosTypeBeneficiaire;
  typeBeneficiaire!: TypeBeneficiaire;
  title!: string;
  niveauUnite?: string;
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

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
  paquetSoinsByTypeBeneficiaires!: any[];

  // typeBeneficiaire!: TypeBeneficiaire;
  categorieTBsSharedCollection: ICategorieTB[] = [];

  paquetSoinSharedCollection: IPaquetSoin[] = [];

  userInfo?: UserInfos;

  editForm = this.fb.group({
    id: [],
    code: [null, [Validators.required]],
    libelle: [null, [Validators.required]],
    // dateEnregistrement: [],
    dateInsert: [],
    userId: [],
    typeStructureId: [],
    structureId: [],
    estFe: [],
    estGratuit: [],
    genre: [],
    montantCotisation: [],
    montantDroitAdhesion: [],
    periodeObservation: [],
    dateEnregistrement: [],
    photo: [],
    photoContentType: [],
    userInsertId: [],
    userUpdateId: [],
    categorieTB: [],
    paquetSoin: [],
  });

  constructor(
    protected typeBeneficiairePaquetSoinService: TypeBeneficiairePaquetSoinService,
    private stateStorageService: StateStorageService,
    protected typeBeneficiaireService: TypeBeneficiaireService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected dataUtils: DataUtils,
    protected fb: FormBuilder,
    protected paquetSoinService: PaquetSoinService,
    protected categorieTBService: CategorieTBService,
    protected eventManager: EventManager
  ) {}

  ngOnInit(): void {
    this.initMessage();
    this.userInfo = this.stateStorageService.getUserInfos();
    this.infosTypeBeneficiaire = new InfosTypeBeneficiaire();
    this.typeStructureId = this.stateStorageService.getUserInfos().idTypeStructure;
    this.infosTypeBeneficiaire.typeStructureId = this.typeStructureId;
    /*this.paquetSoinService.queryType(this.stateStorageService.getUserInfos().idStructure!).subscribe((res: any) => {
      this.paquetSoinSharedCollection=res.body;
      console.log(" this.paquetSoinSharedCollection", this.paquetSoinSharedCollection)
    });*/
    this.loadCategorieTBshipsOptions();
    this.loadPaquetshipsOptions();

    this.activatedRoute.data.subscribe(({ typeBeneficiaire }) => {
      this.updateForm(typeBeneficiaire);

      this.typeBeneficiaire = typeBeneficiaire;
      // console.log(" this.typeBeneficiaire.genre", this.typeBeneficiaire.genre)
      if (typeBeneficiaire.id !== undefined && typeBeneficiaire.id !== null) {
        this.title = ' Modification du type de bénéficiaire: ';
        console.log('typeben', typeBeneficiaire);
        this.paquetSoinField = typeBeneficiaire.paquetSoin;
        this.typeBeneficiaireService.find(typeBeneficiaire.id).subscribe((res: HttpResponse<ITypeBeneficiaire>) => {
          console.log('liste', res.body!.paquetSoin, 'infosTypeBeneficiaire', this.infosTypeBeneficiaire);
          if (res.body !== null) {
            if (res.body !== undefined && res.body !== null) {
              this.infosTypeBeneficiaire.id = typeBeneficiaire.id;
              this.infosTypeBeneficiaire.code = typeBeneficiaire.code;
              this.infosTypeBeneficiaire.libelle = typeBeneficiaire.libelle;
              this.infosTypeBeneficiaire.estFe = typeBeneficiaire.estFe;
              this.infosTypeBeneficiaire.estGratuit = typeBeneficiaire.estGratuit;
              this.infosTypeBeneficiaire.categorieTB = typeBeneficiaire.categorieTB;
              //this.infosTypeBeneficiaire.paquetSoin=typeBeneficiaire.paquetSoin;
              this.infosTypeBeneficiaire.montantDroitAdhesion = typeBeneficiaire.montantDroitAdhesion;
              this.infosTypeBeneficiaire.montantCotisation = typeBeneficiaire.montantCotisation;
              this.infosTypeBeneficiaire.photo = typeBeneficiaire.photo;
              this.infosTypeBeneficiaire.photoContentType = typeBeneficiaire.photoContentType;
            }
          }
          this.handleNavigation();
        });
      } else {
        this.title = ' Ajout type de bénéficiaire';
        //this.handleNavigation();
      }
    });
  }

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(5000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }
  public afficheMessage(msg: string, typeMessage?: string): void {
    console.log('mess', msg);
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  validation(): boolean {
    if (
      this.infosTypeBeneficiaire.code === undefined ||
      this.infosTypeBeneficiaire.code === null ||
      this.infosTypeBeneficiaire.code?.trim() === ''
    ) {
      return false;
    }
    if (
      this.infosTypeBeneficiaire.libelle === undefined ||
      this.infosTypeBeneficiaire.libelle === null ||
      this.infosTypeBeneficiaire.libelle?.trim() === ''
    ) {
      return false;
    }
    if (this.infosTypeBeneficiaire.categorieTB === undefined || this.infosTypeBeneficiaire.categorieTB === null) {
      return false;
    }
    if (this.infosTypeBeneficiaire.montantDroitAdhesion === undefined || this.infosTypeBeneficiaire.montantDroitAdhesion === null) {
      return false;
    }
    if (this.infosTypeBeneficiaire.montantCotisation === undefined || this.infosTypeBeneficiaire.montantCotisation === null) {
      return false;
    }

    this.infosTypeBeneficiaire.code = this.infosTypeBeneficiaire.code?.trim();
    this.infosTypeBeneficiaire.libelle = this.infosTypeBeneficiaire.libelle?.trim();
    return true;
  }

  /* validation(): boolean {
    if (this.infosTypeBeneficiaire.code === undefined || this.infosTypeBeneficiaire.code === null || this.infosTypeBeneficiaire.code?.trim() === '') {
      return false;
    }
    if (
      this.infosTypeBeneficiaire.libelle === undefined ||
      this.infosTypeBeneficiaire.libelle === null ||
      this.infosTypeBeneficiaire.libelle?.trim() === ''
    ) {
      return false;
    }
    if (
      this.infosTypeBeneficiaire.paquetSoinChoisis?.length === undefined ||
      this.infosTypeBeneficiaire.paquetSoinChoisis?.length === null ||
      this.infosTypeBeneficiaire.paquetSoinChoisis?.length === 0
    ) {
      return false;
    }
    this.infosTypeBeneficiaire.code = this.infosTypeBeneficiaire.code?.trim();
    this.infosTypeBeneficiaire.libelle = this.infosTypeBeneficiaire.libelle?.trim();
    return true;
  }*/

  /* loadPage(page?: number): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.typeBeneficiaireService
      .queryPaquets({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 5,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IInfosTypeBeneficiairePaquetSoin[]>) => {
          this.isLoading = false;
          console.log("res.body",res.body);

          this.onSuccess(res.body, res.headers, pageToLoad);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }*/
  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFichier(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  setFileData(event: Event, field: string, isImage: boolean): void {
    this.dataUtils.loadFileToForm(event, this.editForm, field, isImage).subscribe({
      error: (err: FileLoadError) =>
        this.eventManager.broadcast(
          new EventWithContent<AlertError>('gestudamgatewayApp.error', { message: err.message })
        ),
    });
  }

  /*add(event: any, serv: any): void {
    if (event.target.checked === true) {
      serv.isChecked = true;
      if (this.infosTypeBeneficiaire.paquetSoinChoisis !== undefined) {
        serv.paquetId = serv.id;
        this.infosTypeBeneficiaire.paquetSoinChoisis.push(serv);
      }
    } else {
      this.allItemsSelected = false;
      if (this.infosTypeBeneficiaire.paquetSoinChoisis !== undefined) {
        for (let i = 0; i < this.infosTypeBeneficiaire.paquetSoinChoisis.length; i++) {
          if (this.infosTypeBeneficiaire.paquetSoinChoisis[i].paquetId === serv.id) {
            serv.isChecked = false;
            this.infosTypeBeneficiaire.paquetSoinChoisis.splice(i, 1);
            break;
          }
        }
      }
    }
  }
*/
  /*ngOnInit(): void {
    this.initMessage();
    this.infosTypeBeneficiaire = new InfosTypeBeneficiaire();
    this.infosTypeBeneficiaire.infosTypeBeneficiairePaquetSoin = [];
    this.infosTypeBeneficiaire.paquetSoinChoisis = [];
    this.typeStructureId = this.stateStorageService.getUserInfos().idTypeStructure;
    this.structureId = this.stateStorageService.getUserInfos().idStructure;
    console.log('this.structureId', this.structureId);
    this.paquetSoinService.queryType(this.stateStorageService.getUserInfos().idStructure!).subscribe((res: any) => {
      this.paquetSoinSharedCollection=res.body;
    });
   
    this.loadCategorieTBshipsOptions();
    this.activatedRoute.data.subscribe(({ typeBeneficiaire }) => {

      this.updateForm(typeBeneficiaire);
      if (typeBeneficiaire.id !== undefined && typeBeneficiaire.id !== null) {
        this.title = ' Modification : ';
        console.log('  this.infosTypeBeneficiaire.categorie',  this.infosTypeBeneficiaire.categorieTB);
        this.typeBeneficiairePaquetSoinService
          .queryPaquetSoinByTypeBeneficiaire(typeBeneficiaire.id)
          .subscribe((res: HttpResponse<ITypeBeneficiairePaquetSoin[]>) => {
            if (res.body !== null) {
              
              if (res.body !== undefined && res.body !== null) {
                this.infosTypeBeneficiaire.paquetSoinChoisis = res.body;
                this.infosTypeBeneficiaire.id = typeBeneficiaire.id;
                this.infosTypeBeneficiaire.code = typeBeneficiaire.code;
                this.infosTypeBeneficiaire.libelle = typeBeneficiaire.libelle;
                this.infosTypeBeneficiaire.categorieTB=typeBeneficiaire.categorieTB
                this.infosTypeBeneficiaire.montantCotisation = typeBeneficiaire.montantCotisation;
                this.infosTypeBeneficiaire.montantDroitAdhesion = typeBeneficiaire.montantDroitAdhesion;
                this.infosTypeBeneficiaire.periodeObservation = typeBeneficiaire.periodeObservation;
                this.infosTypeBeneficiaire.estFe = typeBeneficiaire.estFe;
                this.infosTypeBeneficiaire.estGratuit = typeBeneficiaire.estGratuit;
                this.infosTypeBeneficiaire.photo = typeBeneficiaire.photo;
                this.infosTypeBeneficiaire.photoContentType = typeBeneficiaire.photoContentType;
              }
            }
            this.handleNavigation();
          });
          
      } else {
        this.title = 'Ajout type Bénéficiaire';
        this.handleNavigation();
      }
    });
  }*/

  previousState(): void {
    window.history.back();
  }

  trackCategorieById(index: number, item: ICategorieTB): number {
    return item.id!;
  }

  trackPaquetSoinById(index: number, item: IPaquetSoin): number {
    return item.id!;
  }
  /*  save(): void {
    // Actualisation Taux
      this.isSaving = true;
      const typeBeneficiaire = this.createFromForm();
      console.log("type",typeBeneficiaire);
      
      if (typeBeneficiaire.id !== undefined) {
        if (
          this.infosTypeBeneficiaire.infosTypeBeneficiairePaquetSoin !== undefined &&
          this.infosTypeBeneficiaire.paquetSoinChoisis?.length !== undefined &&
          this.infosTypeBeneficiaire.paquetSoinChoisis?.length !== null &&
          this.infosTypeBeneficiaire.paquetSoinChoisis?.length !== 0
        ) {
          for (const serv of this.infosTypeBeneficiaire.infosTypeBeneficiairePaquetSoin) {
            for (const servChoisi of this.infosTypeBeneficiaire.paquetSoinChoisis) {
              if (serv.id === servChoisi.paquetId) {
                serv.isChecked = true;
               
              }
            }
          }
        }

        this.infosTypeBeneficiaire.userUpdateId = this.stateStorageService.getUserInfos().id;
        this.infosTypeBeneficiaire.userInsertId = this.stateStorageService.getUserInfos().id;
        this.infosTypeBeneficiaire.typeStructureId = this.stateStorageService.getUserInfos().idTypeStructure;
        this.infosTypeBeneficiaire.structureId = this.stateStorageService.getUserInfos().idStructure;

        console.log('this.infosTypeBeneficiaire === ', this.infosTypeBeneficiaire);
        this.subscribeToSaveResponse(this.typeBeneficiaireService.update(this.infosTypeBeneficiaire));
      } else {
        this.infosTypeBeneficiaire.userInsertId = this.stateStorageService.getUserInfos().id;
        this.infosTypeBeneficiaire.typeStructureId = this.stateStorageService.getUserInfos().idTypeStructure;
        this.infosTypeBeneficiaire.structureId = this.stateStorageService.getUserInfos().idStructure;
        console.log('this', this.editForm.get('categorieTB')!.value?.id);

        console.log('this.infosTypeBeneficiaire', this.infosTypeBeneficiaire);
        this.subscribeToSaveResponse(this.typeBeneficiaireService.create(this.infosTypeBeneficiaire));
      }
    
  }
 */

  save(): void {
    this.isSaving = true;
    const typeBeneficiaire = this.createFromForm();

    if (typeBeneficiaire.id !== undefined) {
      this.infosTypeBeneficiaire.structureId = this.stateStorageService.getUserInfos().idStructure;
      this.infosTypeBeneficiaire.userUpdateId = this.stateStorageService.getUserInfos().id;
      //this.infosTypeBeneficiaire.montantCotisation = this.editForm.get(['montantCotisation'])!.value;
      this.infosTypeBeneficiaire.paquetSoin = this.paquetSoinField;

      console.log(' this.infosTypeBeneficiaire', this.infosTypeBeneficiaire);

      this.subscribeToSaveResponse(this.typeBeneficiaireService.update(this.infosTypeBeneficiaire));
    } else {
      console.log('dans create', this.infosTypeBeneficiaire);
      this.infosTypeBeneficiaire.structureId = this.stateStorageService.getUserInfos().idStructure;
      this.infosTypeBeneficiaire.userInsertId = this.stateStorageService.getUserInfos().id;
      this.infosTypeBeneficiaire.paquetSoin = this.paquetSoinField;

      //console.log(' this.infosTypeBeneficiaire', this.infosTypeBeneficiaire);

      this.subscribeToSaveResponse(this.typeBeneficiaireService.create(this.infosTypeBeneficiaire));
    }
  }

  trackId(index: number, item: ITypeBeneficiaire): number {
    return item.id!;
  }

  /* protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeBeneficiaire>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      (res: HttpResponse<ITypeBeneficiaire>) => this.onSaveSuccess(res.body),
      (res: any) => this.onSaveError(res?.error?.title !== undefined ? res?.error?.title : null)
    );
  }

  protected onSaveSuccess(ad: ITypeBeneficiaire | null): void {
    console.log('addd', ad);
    this.afficheMessage('Opération effectuée avec succès.', 'success');
    if (ad !== null) {
      this.isSaving = false;
    }
    this.previousState();
  }

  protected onSaveError(errorMessage: string): void {
    this.isSaving = false;
    if (errorMessage !== null) {
      this.afficheMessage(errorMessage, 'danger');
    } else {
      this.afficheMessage('Une erreur est survenue.', 'danger');
    }
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  } */

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeBeneficiaire>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      () => this.onSaveSuccess(),
      () => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    if (this.infosTypeBeneficiaire?.id !== undefined) {
      Swal.fire('Succès', 'Modification type bénéficiaire effectué avec succès', 'success').then(() => {
        this.previousState();
      });
    } else {
      Swal.fire('Succès', 'Ajout type bénéficiaire effectué avec succès', 'success').then(() => {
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

  protected updateForm(typeBeneficiaire: ITypeBeneficiaire): void {
    this.editForm.patchValue({
      id: typeBeneficiaire.id,
      code: typeBeneficiaire.code,
      libelle: typeBeneficiaire.libelle,
      estFe: typeBeneficiaire.estFe,
      estGratuit: typeBeneficiaire.estGratuit,
      genre: typeBeneficiaire.genre,
      categorieTB: typeBeneficiaire.categorieTB,
      montantDroitAdhesion: typeBeneficiaire.montantDroitAdhesion,
      montantCotisation: typeBeneficiaire.montantCotisation,
      photo: typeBeneficiaire.photo,
      photoContentType: typeBeneficiaire.photoContentType,
      periodeObservation: typeBeneficiaire.periodeObservation,
      structureId: typeBeneficiaire.structureId,
      dateEnregistrement: typeBeneficiaire.dateEnregistrement,
      paquetSoin: typeBeneficiaire.paquetSoin,
      typeStructureId: typeBeneficiaire.typeStructureId,
      userInsertId: typeBeneficiaire.userInsertId,
      userUpdateId: typeBeneficiaire.userUpdateId,
    });
  }

  protected createFromForm(): ITypeBeneficiaire {
    return {
      ...new TypeBeneficiaire(),
      id: this.editForm.get(['id'])!.value,
      code: this.editForm.get(['code'])!.value,
      estFe: this.editForm.get(['estFe'])!.value,
      estGratuit: this.editForm.get(['estGratuit'])!.value,
      genre: this.editForm.get(['genre'])!.value,
      libelle: this.editForm.get(['libelle'])!.value,
      montantCotisation: this.editForm.get(['montantCotisation'])!.value,
      montantDroitAdhesion: this.editForm.get(['montantDroitAdhesion'])!.value,
      periodeObservation: this.editForm.get(['periodeObservation'])!.value,
      photo: this.editForm.get(['photo'])!.value,
      photoContentType: this.editForm.get(['photoContentType'])!.value,
      paquetSoin: this.editForm.get(['paquetSoin'])!.value,
      categorieTB: this.editForm.get(['categorieTB'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      dateEnregistrement: this.editForm.get(['dateEnregistrement'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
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
        //this.loadPage(pageNumber);
      }
    });
  }

  protected loadCategorieTBshipsOptions(): void {
    this.categorieTBService
      .query()
      .pipe(map((res: HttpResponse<ICategorieTB[]>) => res.body ?? []))
      .pipe(
        map((categorieTBs: ICategorieTB[]) =>
          this.categorieTBService.addCategorieTBToCollectionIfMissing(categorieTBs, this.editForm.get('categorieTB')!.value)
        )
      )
      .subscribe((categorieTBs: ICategorieTB[]) => (this.categorieTBsSharedCollection = categorieTBs));
  }

  protected loadPaquetshipsOptions(): void {
    this.paquetSoinService
      .queryType(this.stateStorageService.getUserInfos().idStructure!)
      .pipe(map((res: HttpResponse<IPaquetSoin[]>) => res.body ?? []))
      .pipe(
        map((paquetSoin: IPaquetSoin[]) =>
          this.paquetSoinService.addPaquetSoinToCollectionIfMissing(paquetSoin, this.editForm.get('paquetSoin')!.value)
        )
      )
      .subscribe(
        (paquetSoin: IPaquetSoin[]) =>
          //console.log("paquetSoins",paquetSoin)
          (this.paquetSoinSharedCollection = paquetSoin)
      );
  }

  /*protected onSuccess(data: IInfosTypeBeneficiairePaquetSoin[] | null, headers: HttpHeaders, page: number): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    // console.log('this.page', this.page);
    // this.infosTypeBeneficiaire = new InfosTypeBeneficiaire();

    this.infosTypeBeneficiaire.infosTypeBeneficiairePaquetSoin = data ?? [];

    if (
      this.infosTypeBeneficiaire.paquetSoinChoisis?.length !== undefined &&
      this.infosTypeBeneficiaire.paquetSoinChoisis?.length !== null &&
      this.infosTypeBeneficiaire.paquetSoinChoisis?.length !== 0
    ) {
      for (const serv of this.infosTypeBeneficiaire.infosTypeBeneficiairePaquetSoin) {
        for (const servChoisi of this.infosTypeBeneficiaire.paquetSoinChoisis) {
          if (serv.id === servChoisi.paquetId) {
            serv.isChecked = true;
          
          }
        }
      }
    }

    this.ngbPaginationPage = this.page;
  }*/

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}
