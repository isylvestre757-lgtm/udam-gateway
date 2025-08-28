import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable, Subject } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IAdhesion, Adhesion } from '../adhesion.model';
import { AdhesionService } from '../service/adhesion.service';
import { IGroupe } from 'app/entities/groupe/groupe.model';
import { GroupeService } from 'app/entities/groupe/service/groupe.service';
import { ICotisation } from 'app/entities/cotisation/cotisation.model';
import { CotisationService } from 'app/entities/cotisation/service/cotisation.service';
import { ITypeGroupe } from 'app/entities/type-groupe/type-groupe.model';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { TypeGroupeService } from 'app/entities/type-groupe/service/type-groupe.service';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { Beneficiaire, IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { BeneficiaireService } from 'app/entities/beneficiaire/service/beneficiaire.service';
import { ITableValeur, TableValeur } from 'app/shared/model/table-valeur.model';
import { TableValeurService } from 'app/entities/table-valeur/service/table-valeur.service';
import { NgbCalendar, NgbDatepickerConfig, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { AgeBen } from 'app/shared/model/ageBen';
import { NgIf } from '@angular/common';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { AlertError } from 'app/shared/alert/alert-error.model';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { ILocalite } from 'app/shared/model/localite.model';
import { IStructure } from 'app/shared/model/structure.model';
import { AssureurService } from 'app/entities/assureur/assureur.service';
import { LocaliteService } from 'app/entities/localite';
import Swal from 'sweetalert2';
import { Statut } from 'app/entities/enumerations/statut.model';
import { CategorieTBService } from 'app/entities/type-beneficiaire/service/categorieTB.service';
import { ICategorieTB } from 'app/shared/model/categorie-tb.model';
import { exit } from 'process';

@Component({
  selector: 'jhi-adhesion-update',
  templateUrl: './adhesion-update.component.html',
})
export class AdhesionUpdateComponent implements OnInit {
  isSaving = false;
  typeGroupesSharedCollection: ITypeGroupe[] = [];
  groupesSharedCollection: IGroupe[] = [];
  cotisationsSharedCollection: ICotisation[] = [];
  typeBeneficiairesSharedCollection: ITypeBeneficiaire[] = [];

  typeBeneficiaireField?: ITypeBeneficiaire;
  structureId!: any;
  typeAdhesions?: ITableValeur[];
  typeAdhesion?: ITableValeur;
  typeAdhesionFamille?: any;
  dateAdhesionn?: dayjs.Dayjs;
  age: AgeBen = new AgeBen();
  successMessage = '';
  typeMessage?: string;
  modalRef?: NgbModalRef;
  _success = new Subject<string>();
  nbMembre?: number | null;
  nbMembreInsert?: number | null;
  dateDebutc?: string;
  dateFinc?: string;

  departement?: ILocalite;
  communes?: ILocalite[];
  structureConnecte?: IStructure;
  id_structure_connect?: number;
  roleMetier?: string = '';
  libCommune?: string = '';
  telephone?: number;

  //Informations Beneficiaires
  beneficiaire?: IBeneficiaire;
  adhesion?: IAdhesion;
  adhesions?: IAdhesion[];
  type: any;
  difference: any;
  prenom?: string;
  nom?: string;
  statut?: string;
  keysd?: string | null = null;
  keys?: string | null = null;
  shownbrMembre?: boolean = true;

  categorieTB?: ICategorieTB[] = [];

  regions?: ILocalite[] = [];
  departements?: ILocalite[] = [];

  idregion?: number;
  iddepartement?: number;
  CODE_REGION = 'RG';

  currentStructure?: any;

  // keys1?: string = '';
  editForm = this.fb.group({
    id: [],
    dateAdhesion: [],
    denomination: [],
    adhesionType: [],
    numeroRNU: [],
    nbrMembre: [],
    nbrMembreInsert: [],
    nom: [],
    statut: [],
    prenom: [],
    dateNaissance: [],
    lieuNaissance: [],
    adresse: [],
    telephone: [],
    numeroPiece: [],
    typePiece: [],
    email: [],
    sexe: [],
    estPaye: [],
    nbrAdherent: [],
    userInsertId: [],
    dateDebutc: [],
    dateFinc: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    cotisation: [],
    typeGroupe: [],
    photo: [],
    commune: [],
    photoContentType: [],
    codeRegion: this.stateStorageService.getUserInfos().codeStructure,
    typeBeneficiaire: [],
    structureId: this.stateStorageService.getUserInfos().idStructure,
  });
  @ViewChild('adherent', { static: false }) adherent!: ElementRef;

  //Valeur denomination
  denominationSet?: string;
  showNumRNU?: boolean;
  showFamilleCard?: boolean;

  constructor(
    protected config: NgbDatepickerConfig,
    protected calendar: NgbCalendar,
    protected adhesionService: AdhesionService,
    protected groupeService: GroupeService,
    protected cotisationService: CotisationService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder,
    protected stateStorageService: StateStorageService,
    protected typeGroupeService: TypeGroupeService,
    protected typeBeneficiaireService: TypeBeneficiaireService,
    protected beneficiaireService: BeneficiaireService,
    protected tableValeurService: TableValeurService,
    protected dataUtils: DataUtils,
    protected eventManager: EventManager,

    protected assureurService: AssureurService,
    protected localiteService: LocaliteService,
    protected categorieTBService: CategorieTBService
  ) {}

  ngOnInit(): void {
    this.config.maxDate = {
      year: this.calendar.getToday().year,
      month: this.calendar.getToday().month,
      day: this.calendar.getToday().day,
    };
    this.roleMetier = this.stateStorageService.getUserInfos().codeRoleMetier;
    this.currentStructure = this.stateStorageService.getUserInfos();
    this.activatedRoute.data.subscribe(({ adhesion }) => {
      this.adhesion = adhesion;
      if (adhesion.id === undefined || adhesion.id === null) {
        const today = dayjs().startOf('day');
        //this.createFromForm();

        if (this.keys === 'FAMILLE') {
          this.denominationSet = this.denominationSet?.concat(
            'Famille ',
            this.editForm.get(['prenom'])!.value,
            ' ',
            this.editForm.get(['nom'])!.value
          );
          this.showFamilleCard = true;
        } else {
          this.denominationSet = this.editForm.get(['denomination'])!.value;
        }

        // adhesion.dateUpdate = today;
      }
      if (adhesion.id !== undefined && adhesion.id !== null) {
        this.typeAdhesionFamille = this.adhesion?.adhesionType;
        this.dateAdhesionn = this.adhesion?.dateAdhesion;
        this.dateDebutc = this.adhesion?.dateDebutc;
        this.dateFinc = this.adhesion?.dateFinc;
        this.nbMembre = adhesion.nbrMembre;
        this.nbMembreInsert = adhesion?.nbrMembreInsert;
        //console.log(' this.nbMembre', this.nbMembre);
        //console.log(' this.nbMembreInit', this.nbMembreInsert);
        // adhesion.dateUpdate = today;
        //this.denominationSet = this.adhesion?.denomination!;
      }
      this.getStructure();

      this.updateForm(adhesion);

      this.loadRelationshipsOptions();
    });
    this.difference = this.adhesion?.nbrMembre;
    this.getCategorieAdhesion();
    this.loadCategorieTBshipsOptions();
    this.getAllRegion();
  }

  openFichier(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  setFileData(event: Event, field: string, isImage: boolean): void {
    this.dataUtils.loadFileToForm(event, this.editForm, field, isImage).subscribe({
      error: (err: FileLoadError) =>
        this.eventManager.broadcast(
          new EventWithContent<AlertError>('gestudamgatewayApp.error', { message: err.message })
        ),
    });
  }

  previousState(): void {
    window.history.back();
  }

  getAllRegion(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe((res: HttpResponse<ILocalite[]>) => {
      if (res.body) {
        this.regions = res.body;
      } else {
        this.regions = [];
        this.departements = [];
        this.communes = [];
      }
    });
  }

  getDepartementByRegion(idRegion?: number): void {
    console.log('idRegion', idRegion);
    if (idRegion) {
      this.localiteService.findLocalitesByRattachement(idRegion).subscribe((res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.departements = res.body;
        }
      });
    } else {
      this.departements = [];
      this.communes = [];
    }
  }

  getCommunesByDepartementId(idDept?: number): void {
    if (idDept) {
      this.localiteService.findLocalitesByRattachement(idDept).subscribe((res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.communes = res.body;
        }
      });
    } else {
      this.communes = [];
    }
  }

  onKeyUp(event: any): void {
    this.keys = event.target.value;
    this.getStructure();
    this.editForm.patchValue({
      dateAdhesion: [],
    });
    //this.createFromForm();
    /*  if (this.keys === 'FAMILLE') {
      this.denominationSet = this.denominationSet?.concat(
        'Famille ',
        this.editForm.get(['prenom'])!.value,
        ' ',
        this.editForm.get(['nom'])!.value
      );

    } else {
      this.denominationSet = this.editForm.get(['denomination'])!.value;
    } */
  }

  changeDenominationValue(): void {
    if (this.keys === 'FAMILLE') {
      this.denominationSet = ['Famille ', this.editForm.get(['prenom'])!.value, ' ', this.editForm.get(['nom'])!.value].join('');
    } else {
      this.denominationSet = this.editForm.get(['denomination'])!.value;
    }
  }

  loadCategorieTBshipsOptions(): void {
    this.categorieTBService.query().subscribe(res => {
      if (res.body) {
        this.categorieTB = res.body;
        console.log(' this.categorieTB1 ', this.categorieTB);
      }
    });
  }

  numeroRnuField(): boolean {
    let bool = false;

    if (!this.categorieTB) {
      console.error('categorieTB is undefined');
      return false;
    }

    this.categorieTB.forEach(element => {
      if (this.typeBeneficiaireField?.categorieTBId === element.id) {
        this.typeBeneficiaireField!.categorieTB = element;
        const code = this.typeBeneficiaireField!.categorieTB.code?.toUpperCase();
        if (code === 'BSF' || code === 'CEC' || code === 'TB003' || code === 'TB002') {
          bool = true;
          return;
        }
      }
    });
    return bool;
  }

  validPhone(): void {
    const maxLength = 9; // Set the desired length

    if (this.telephone && this.telephone.toString().length > maxLength) {
      // If input value exceeds maximum length, truncate it
      this.telephone = parseInt(this.telephone.toString().slice(maxLength, this.telephone.toString().length), 10);
    }
  }

  onKeyUpd(event: any): void {
    //  this.today = new Date();

    console.log('this.config.maxDate', this.config.maxDate.month);
    this.keysd = event.target.value;
    const an = this.keysd?.substr(0, 4); // l'année (les quatre premiers caractères
    // const an = this.keysd?.split("-");
    const m = this.keysd?.substr(5, 2);
    /*  console.log(
      'keysd',
      this.keysd,
      'an',
      an,
      'm',
      m,
      'this.config.maxDate',
      this.config.maxDate,
      'this.config.maxDate.year',
      this.config.maxDate.year,
      'this.config.maxDate.month',
      this.config.maxDate.month
    );
    console.log("Number(m)",Number(m))*/
    if (m !== undefined && an !== undefined && Number(this.config.maxDate.month) >= Number(m)) {
      this.age.annee = Number(this.config.maxDate.year) - Number(an);
      this.age.mois = Number(this.config.maxDate.month) - Number(m);
      console.log('age', this.age);
    } else if (m !== undefined && an !== undefined && Number(m) > Number(this.config.maxDate.month)) {
      this.age.annee = Number(this.config.maxDate.year) - Number(an) - 1;
      this.age.mois = 12 - Number(m) + Number(this.config.maxDate.month);
      console.log('age', this.age);
    }
  }

  /* onKeyUp1(event: any): void {
    this.keys1 = event.target.value;
  }*/

  save(): void {
    this.isSaving = true;
    const adhesion = this.createFromForm();
    this.verifRegionAndDepartement();

    if (adhesion.id !== undefined) {
      // console.log("adhesion.nbrMembre",adhesion.nbrMembre,"adhesion.nbrMembreInsert",this.nbMembreInsert)
      /*  for (let i = 0; i < adhesion.nbrMembre! - this.difference; i++) {
        this.beneficiaire = new Beneficiaire();
        this.beneficiaire.cotisation = adhesion.cotisation;
        this.beneficiaire.structureId = adhesion.structureId;
        this.beneficiaire.adherent = false;
        this.beneficiaire.typeBeneficiaire = adhesion.typeBeneficiaire;
        this.subscribeToSaveResponse1(this.beneficiaireService.create(this.beneficiaire));
      }*/
      // adhesion.nbrAdherent = adhesion.nbrMembre;

      if (adhesion.typeBeneficiaire?.libelle?.toUpperCase() !== 'BSF') {
        adhesion.numeroRNU = null;
      }
      if (this.currentStructure.codeStructure === 'CSU') {
        adhesion.idRegion = this.idregion;
        adhesion.idDepartement = this.iddepartement;
        adhesion.commune = this.libCommune;
      }
      if (this.currentStructure.codeStructure !== 'CSU') {
        adhesion.idRegion = this.currentStructure?.idRegion;
        adhesion.idDepartement = this.currentStructure?.idDepartement;
      }

      this.subscribeToSaveResponse(this.adhesionService.update(adhesion));
    } else {
      /* if(this.adhesion?.typeBeneficiaire?.montantDroitAdhesion===0){
        this.adhesion.estPaye=true;
     }*/
      if (adhesion.adhesionType === 'FAMILLE') {
        adhesion.nbrMembre = 0;
        console.log(' this.roleMetier1 ', this.roleMetier);
        if (this.roleMetier === 'ROLE_ASSUREUR_UDAM' || this.roleMetier === 'ASSUREURCSU') {
          adhesion.statut = Statut.VALIDE;
        } else {
          adhesion.statut = Statut.SAISI;
        }
        if (this.currentStructure.codeStructure === 'CSU') {
          adhesion.idRegion = this.idregion;
          adhesion.idDepartement = this.iddepartement;
          adhesion.commune = this.libCommune;
        }
        if (this.currentStructure.codeStructure !== 'CSU') {
          adhesion.idRegion = this.currentStructure?.idRegion;
          adhesion.idDepartement = this.currentStructure?.idDepartement;
        }
        this.subscribeToSaveResponse(this.adhesionService.create(adhesion));
      } else {
        if (adhesion.adhesionType === 'GROUPE') {
          if (adhesion.nbrMembre === 0) {
            Swal.fire('Veuillez renseignez le nombre de membre', 'Erreur ', 'error');
          } else {
            if (this.roleMetier === 'ROLE_ASSUREUR_UDAM' || this.roleMetier === 'ASSUREURCSU') {
              adhesion.statut = Statut.VALIDE;
            } else {
              adhesion.statut = Statut.SAISI;
            }
            if (this.currentStructure.codeStructure === 'CSU') {
              adhesion.idRegion = this.idregion;
              adhesion.idDepartement = this.iddepartement;
              adhesion.commune = this.libCommune;
            }
            if (this.currentStructure.codeStructure !== 'CSU') {
              adhesion.idRegion = this.currentStructure?.idRegion;
              adhesion.idDepartement = this.currentStructure?.idDepartement;
            }
            //adhesion.nbrAdherent = adhesion.nbrMembre;

            this.subscribeToSaveResponse(this.adhesionService.create(adhesion));
          }
        }
      }

      //adhesion.nbrAdherent = 0;
    }
  }
  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  verifRegionAndDepartement(): void {
    if (this.currentStructure.codeStructure === 'CSU' && (!this.idregion || !this.iddepartement)) {
      Swal.fire('Veuillez renseignez la région et le département', 'Erreur ', 'error');
      return;
    }
  }
  getCategorieAdhesion(): void {
    this.tableValeurService.findCategorieAdhesion().subscribe(
      (res: HttpResponse<ITableValeur[]>) => {
        this.typeAdhesions = res.body!;
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  trackGroupeById(index: number, item: IGroupe): number {
    return item.id!;
  }
  trackTypeGroupeById(index: number, item: ITypeGroupe): number {
    return item.id!;
  }
  trackCotisationById(index: number, item: ICotisation): number {
    return item.id!;
  }
  trackTypeBeneficiaireById(index: number, item: ITypeBeneficiaire): number {
    return item.id!;
  }

  getStructure(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    if (this.id_structure_connect !== undefined) {
      this.assureurService.findStructure(this.id_structure_connect).subscribe((res: HttpResponse<IStructure>) => {
        if (res.body) {
          this.structureConnecte = res.body;
          this.departement = this.structureConnecte.departement;
          if (this.stateStorageService.getUserInfos().codeTypeStructure === 'AUDAM') {
            this.getCommunesByDepartement();
          }
        }
      });
    }
  }

  getCommunesByDepartement(): void {
    if (this.departement?.id) {
      this.localiteService.findLocalitesByRattachement(this.departement.id).subscribe((res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.communes = res.body;
        }
      });
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IAdhesion>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      () => this.onSaveSuccess(),
      () => this.onSaveError()
    );
  }

  protected subscribeToSaveResponse1(result: Observable<HttpResponse<IBeneficiaire>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      () => this.onSaveSuccess(),
      () => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }
  protected onError(errorMessage: string): void {
    this.afficheMessage(errorMessage, 'error');
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(adhesion: IAdhesion): void {
    if (adhesion.typeBeneficiaire?.libelle?.toUpperCase() === 'BSF') {
      this.showNumRNU = true;
    }
    if (adhesion.adhesionType?.toUpperCase() === 'GROUPE') {
      //this.shownbrMembre = true;
      this.keys = 'GROUPE';
    }

    if (adhesion.adhesionType?.toUpperCase() === 'FAMILLE') {
      //this.shownbrMembre = true;
      this.keys = 'FAMILLE';
    }

    this.editForm.patchValue({
      id: adhesion.id,
      dateAdhesion: adhesion.dateAdhesion,
      estPaye: adhesion.estPaye,
      adhesionType: adhesion.adhesionType,
      numeroRNU: adhesion.numeroRNU,
      userInsertId: adhesion.userInsertId,
      userUpdateId: adhesion.userUpdateId,
      dateDebutc: adhesion.dateDebutc,
      dateFinc: adhesion.dateFinc,
      dateInsert: adhesion.dateInsert ? adhesion.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: adhesion.dateUpdate ? adhesion.dateUpdate.format(DATE_TIME_FORMAT) : null,
      //  cotisation: adhesion.cotisation,
      typeGroupe: adhesion.typeGroupe,
      typeBeneficiaire: adhesion.typeBeneficiaire,
      denomination: adhesion.denomination,
      nbrMembre: adhesion.nbrMembre,
      nbrMembreInsert: adhesion.nbrMembreInsert,
      nbrAdherent: adhesion.nbrAdherent,
      statut: adhesion.statut,
      nom: adhesion.nom,
      telephone: adhesion.telephone,
      adresse: adhesion.adresse,
      prenom: adhesion.prenom,
      dateNaissance: adhesion.dateNaissance,
      lieuNaissance: adhesion.lieuNaissance,
      // email: adhesion.email,
      numeroPiece: adhesion.numeroPiece,
      typePiece: adhesion.typePiece,
      sexe: adhesion.sexe,
      photo: adhesion.photo,
      photoContentType: adhesion.photoContentType,
      commune: adhesion.commune,
      structureId: this.stateStorageService.getUserInfos().idStructure,
      codeRegion: this.stateStorageService.getUserInfos().codeStructure,
    });

    if (this.keys === 'GROUPE') {
      this.editForm.patchValue({
        nbrMembre: adhesion.nbrMembre,
        nbrAdherent: adhesion.nbrAdherent,
      });
    }

    this.denominationSet = adhesion.denomination!;

    this.typeGroupesSharedCollection = this.typeGroupeService.addTypeGroupeToCollectionIfMissing(
      this.typeGroupesSharedCollection,
      adhesion.typeGroupe
    );
    this.typeBeneficiairesSharedCollection = this.typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing(
      this.typeBeneficiairesSharedCollection,
      adhesion.typeBeneficiaire
    );
  }

  protected loadRelationshipsOptions(): void {
    /*   this.typeGroupeService
      .query()
      .pipe(map((res: HttpResponse<ITypeGroupe[]>) => res.body ?? []))
      .pipe(
        map((typeGroupes: ITypeGroupe[]) =>
          this.typeGroupeService.addTypeGroupeToCollectionIfMissing(typeGroupes, this.editForm.get('typeGroupe')!.value)
        )
      )
      .subscribe((typeGroupes: ITypeGroupe[]) => (this.typeGroupesSharedCollection = typeGroupes)); */

    /*  this.cotisationService
      .query()
      .pipe(map((res: HttpResponse<ICotisation[]>) => res.body ?? []))
      .pipe(
        map((cotisations: ICotisation[]) =>
          this.cotisationService.addCotisationToCollectionIfMissing(cotisations, this.editForm.get('cotisation')!.value)
        )
      )
      .subscribe((cotisations: ICotisation[]) => (this.cotisationsSharedCollection = cotisations)); */
    this.structureId = this.stateStorageService.getUserInfos().idStructure;
    this.typeBeneficiaireService
      .query({
        structureId: this.structureId,
      })
      .pipe(map((res: HttpResponse<ITypeBeneficiaire[]>) => res.body ?? []))
      .pipe(
        map((typeBeneficiaires: ITypeBeneficiaire[]) =>
          this.typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing(
            typeBeneficiaires,
            this.editForm.get('typeBeneficiaire')!.value
          )
        )
      )
      .subscribe((typeBeneficiaires: ITypeBeneficiaire[]) => (this.typeBeneficiairesSharedCollection = typeBeneficiaires));
  }

  protected createFromForm(): IAdhesion {
    return {
      ...new Adhesion(),
      id: this.editForm.get(['id'])!.value,
      dateAdhesion: this.editForm.get(['dateAdhesion'])!.value,
      adhesionType: this.editForm.get(['adhesionType'])!.value,
      numeroRNU: this.editForm.get(['numeroRNU'])!.value,
      estPaye: this.editForm.get(['estPaye'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateDebutc: this.editForm.get(['dateDebutc'])!.value,
      dateFinc: this.editForm.get(['dateFinc'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      typeGroupe: this.editForm.get(['typeGroupe'])!.value,
      typeBeneficiaire: this.editForm.get(['typeBeneficiaire'])!.value,
      //  cotisation: this.editForm.get(['cotisation'])!.value,
      denomination: this.editForm.get(['denomination'])!.value,
      nbrMembre: this.editForm.get(['nbrMembre'])!.value,
      nbrMembreInsert: this.editForm.get(['nbrMembreInsert'])!.value,
      nbrAdherent: this.editForm.get(['nbrAdherent'])!.value,
      prenom: this.editForm.get(['prenom'])!.value,
      nom: this.editForm.get(['nom'])!.value,
      statut: this.editForm.get(['statut'])!.value,
      dateNaissance: this.editForm.get(['dateNaissance'])!.value,
      lieuNaissance: this.editForm.get(['lieuNaissance'])!.value,
      adresse: this.editForm.get(['adresse'])!.value,
      telephone: this.editForm.get(['telephone'])!.value,
      // email: this.editForm.get(['email'])!.value,
      typePiece: this.editForm.get(['typePiece'])!.value,
      numeroPiece: this.editForm.get(['numeroPiece'])!.value,
      sexe: this.editForm.get(['sexe'])!.value,
      photo: this.editForm.get(['photo'])!.value,
      photoContentType: this.editForm.get(['photoContentType'])!.value,
      commune: this.editForm.get(['commune'])!.value,

      codeRegion: this.stateStorageService.getUserInfos().codeStructure,
    };
  }
}
