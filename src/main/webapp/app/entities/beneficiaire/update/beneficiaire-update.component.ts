import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IBeneficiaire, Beneficiaire } from '../beneficiaire.model';
import { BeneficiaireService } from '../service/beneficiaire.service';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { ITypePiece } from 'app/entities/type-piece/type-piece.model';
import { TypePieceService } from 'app/entities/type-piece/service/type-piece.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { AlertError } from 'app/shared/alert/alert-error.model';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { CotisationService } from 'app/entities/cotisation/service/cotisation.service';
import { Cotisation, ICotisation } from 'app/entities/cotisation/cotisation.model';
import { IRelation } from 'app/entities/relation/relation.model';
import { RelationService } from 'app/entities/relation/service/relation.service';
import { AdhesionService } from 'app/entities/adhesion/service/adhesion.service';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { NgbCalendar, NgbDatepickerConfig, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ITitulaire } from 'app/entities/titulaire/titulaire.model';
import { TitulaireService } from 'app/entities/titulaire/service/titulaire.service';
import { AgeBen } from 'app/shared/model/ageBen';
import { IStructure } from 'app/shared/model/structure.model';
import { AssureurService } from 'app/entities/assureur/service/assureur.service';
import { ILocalite, Localite } from 'app/shared/model/localite.model';
import { HistoriqueService } from 'app/entities/historique/service/historique.service';
import { HistoriqueDialogComponent } from 'app/entities/beneficiaire/historique/roles_page-dialog.component';
import { LocaliteService } from 'app/entities/localite/localite.service';
import Swal from 'sweetalert2';
import { Statut } from 'app/entities/enumerations/statut.model';
import { IUserInfos } from 'app/shared/model/userInfos';

@Component({
  selector: 'jhi-beneficiaire-update',
  templateUrl: './beneficiaire-update.component.html',
})
export class BeneficiaireUpdateComponent implements OnInit {
  isSaving = false;
  titre?: string;
  formGroup?: FormGroup;
  //dateNaiss?: dayjs.Dayjs;
  dateNaiss?: any;
  typeBeneficiairesSharedCollection: ITypeBeneficiaire[] = [];

  typePiecesSharedCollection: ITypePiece[] = [];

  cotisationsSharedCollection: ICotisation[] = [];

  relationsSharedCollection: IRelation[] = [];

  adhesionsSharedCollection: IAdhesion[] = [];

  titulairesSharedCollection: ITitulaire[] = [];

  beneficiaire?: IBeneficiaire;

  departement?: ILocalite;
  communes?: ILocalite[];
  structureConnecte?: IStructure;
  id_structure_connect?: number;
  roleMetier?: string = '';
  idCotisation?: any;
  age: AgeBen = new AgeBen();
  groupeId?: string;
  groupeNumber?: any;
  id?: number;
  keysd?: string;
  today?: Date;
  keys?: string = '';
  keys1?: string = '';
  keys2?: string = '';
  libCommune?: string = '';
  lien?: boolean;
  beneficiaires: any;
  isFeminin = false;
  idBeneficiaire: any;
  editForm = this.fb.group({
    id: [],
    code: [],
    codeMutuelle: [],
    nom: [],
    prenom: [],
    adresse: [],
    dateNaissance: [],
    lieuNaissance: [],
    telephone: [],
    email: [],
    sexe: [],
    etat: [],
    photo: [],
    photoContentType: [],
    numeroPiece: [],
    activitePrincipal: [],
    structureId: this.stateStorageService.getUserInfos().idStructure,
    userInsertId: [],
    userUpdateId: [],
    dateDebutc: [],
    dateFinc: [],
    dateInsert: [],
    dateUpdate: [],
    typeBeneficiaire: [],
    titulaire: [],
    typePiece: [],
    cotisation: [],
    relation: [],
    adherent: [],
    enceinte: [],
    adhesion: [],
    aligner: [],
    createwhithadhesion: [],
    trancheAge: [],
    autreRelation: [],
    commune: [],
    statut: [],
  });

  currentStructure?: IUserInfos;
  libRegion?: string;
  libDepartement?: string;
  regions?: ILocalite[];
  departements?: ILocalite[];

  idregion?: number | null;
  iddepartement?: number | null;

  private CODE_REGION = 'RG';

  constructor(
    protected config: NgbDatepickerConfig,
    protected calendar: NgbCalendar,
    protected beneficiaireService: BeneficiaireService,
    protected typeBeneficiaireService: TypeBeneficiaireService,
    protected typePieceService: TypePieceService,
    protected cotisationService: CotisationService,
    protected relationService: RelationService,
    protected adhesionService: AdhesionService,
    protected activatedRoute: ActivatedRoute,
    protected titulaireService: TitulaireService,
    protected fb: FormBuilder,
    protected stateStorageService: StateStorageService,
    protected dataUtils: DataUtils,
    protected eventManager: EventManager,
    protected assureurService: AssureurService,
    protected historiqueService: HistoriqueService,
    protected modalService: NgbModal,
    protected localiteService: LocaliteService
  ) {}

  ngOnInit(): void {
    this.getStructure();
    this.config.maxDate = {
      year: this.calendar.getToday().year,
      month: this.calendar.getToday().month,
      day: this.calendar.getToday().day,
    };
    this.currentStructure = this.stateStorageService.getUserInfos();
    this.roleMetier = this.stateStorageService.getUserInfos().codeRoleMetier;
    this.groupeId = this.activatedRoute.snapshot.paramMap.get('idGroupe')!;
    this.activatedRoute.data.subscribe(({ beneficiaire }) => {
      this.beneficiaire = beneficiaire;
      if (beneficiaire.id === undefined) {
        //const today = dayjs();
        const today = dayjs().startOf('day');

        beneficiaire.dateInsert = today;
        // beneficiaire.cotisation=this.activatedRoute.snapshot.paramMap.get('idGroupe');
        // beneficiaire.groupe = this.groupesSharedCollection;
        this.titre = 'Ajouter un nouveau membre';
      }
      if (beneficiaire.id !== undefined) {
        this.beneficiaires = beneficiaire;
        const today = dayjs();
        this.idBeneficiaire = beneficiaire.id;
        // beneficiaire.dateInsert = today;
        beneficiaire.dateUpdate = today;
        // beneficiaire.cotisation=this.activatedRoute.snapshot.paramMap.get('idGroupe');
        //  beneficiaire.groupe = this.groupesSharedCollection;
        this.titre = 'Modification : ' + String(beneficiaire.nom) + ' ' + String(beneficiaire.prenom);
        this.lien = this.beneficiaire?.adherent;
        this.dateNaiss = this.beneficiaire?.dateNaissance;
        if (this.beneficiaire?.commune) {
          this.libCommune = this.beneficiaire.commune;
        }
        this.updateForm(beneficiaire);

        this.loadRelationshipsOptions();
        const an = this.dateNaiss.substr(0, 4); // l'année (les quatre premiers caractères de la chaîne à partir de 6)

        const mois = this.dateNaiss.substr(5, 2); // On selectionne le mois de la date de naissance
        if (mois !== undefined && an !== undefined && Number(this.config.maxDate.month) >= mois) {
          this.age.annee = Number(this.config.maxDate.year) - an;
          this.age.mois = Number(this.config.maxDate.month) - mois;
        } else if (mois !== undefined && an !== undefined && mois > Number(this.config.maxDate.month)) {
          this.age.annee = Number(this.config.maxDate.year) - an - 1;
          this.age.mois = 12 - mois + Number(this.config.maxDate.month);
        }
      }
    });
    this.groupeNumber = this.activatedRoute.snapshot.paramMap.get('idGroupe');
    this.idCotisation = this.groupeNumber;

    this.formGroup = this.fb.group({
      emailctrl: ['', [Validators.required, Validators.email]],
    });

    this.getAllRegion();
    // alert(this.departement?.libelle);
    if (this.currentStructure.codeStructure !== 'CSU') {
      this.getCommunesByDepartement();
    }
  }

  getAllRegion(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe((res: HttpResponse<ILocalite[]>) => {
      if (res.body) {
        this.regions = res.body;

        // If currentStructure has idRegion, preselect the region and load departments
      }
    });
  }

  getDepartementByRegion(idRegion?: number): void {
    console.log('idRegion', idRegion);
    if (idRegion) {
      this.localiteService.findLocalitesByRattachement(idRegion).subscribe((res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.departements = res.body;
          // Clear communes when department changes
          this.communes = [];
          this.libCommune = '';

          // If currentStructure has id, preselect the department and load communes
        }
      });
    } else {
      // Clear both departments and communes if no region selected
      this.departements = [];
      this.communes = [];
      this.iddepartement = undefined;
      this.libCommune = '';
    }
  }

  getCommunesByDepartementId(idDept?: number): void {
    if (idDept) {
      this.localiteService.findLocalitesByRattachement(idDept).subscribe((res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.communes = res.body;
          // Clear selected commune
          this.libCommune = '';
        }
      });
    } else {
      // Clear communes if no department selected
      this.communes = [];
      this.libCommune = '';
    }
  }

  get emailid(): any {
    return this.formGroup?.controls;
  }
  getSexe(): any {
    if (this.editForm.get('sexe')!.value === 'FEMININ') {
      this.isFeminin = true;
    } else {
      this.isFeminin = false;
    }
  }

  getStructure(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    if (this.id_structure_connect !== undefined) {
      this.assureurService.findStructure(this.id_structure_connect).subscribe((res: HttpResponse<IStructure>) => {
        if (res.body) {
          this.structureConnecte = res.body;
          this.departement = this.structureConnecte.departement;
          this.getCommunesByDepartement();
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

  onKeyUp(event: any): void {
    this.keys = event.target.value;
  }

  onKeyUpd(event: any): void {
    //  this.today = new Date();

    this.keysd = event.target.value;
    const an = this.keysd?.substr(0, 4); // l'année (les quatre premiers caractères
    // const an = this.keysd?.split("-");
    const m = this.keysd?.substr(5, 2);
    if (m !== undefined && an !== undefined && Number(this.config.maxDate.month) >= Number(m)) {
      this.age.annee = Number(this.config.maxDate.year) - Number(an);
      this.age.mois = Number(this.config.maxDate.month) - Number(m);
    } else if (m !== undefined && an !== undefined && Number(m) > Number(this.config.maxDate.month)) {
      this.age.annee = Number(this.config.maxDate.year) - Number(an) - 1;
      this.age.mois = 12 - Number(m) + Number(this.config.maxDate.month);
    }
  }
  onKeyUp1(event: any): void {
    this.keys1 = event.target.value;
  }
  onKeyUp2(event: any): void {
    this.keys2 = event.target.value;
  }

  previousState(): void {
    window.history.back();
  }

  verifRegionAndDepartement(): void {
    if (this.currentStructure?.codeStructure === 'CSU' && (!this.idregion || !this.iddepartement)) {
      Swal.fire('Veuillez renseignez la région et le département', 'Erreur ', 'error');
      return;
    }
  }

  save(): void {
    this.isSaving = true;
    const beneficiaire = this.createFromForm();
    if (this.roleMetier === 'ROLE_ASSUREUR_UDAM') {
      beneficiaire.statut = Statut.VALIDE;
    } else {
      beneficiaire.statut = Statut.SAISI;
    }

    this.verifRegionAndDepartement();

    if (this.currentStructure?.codeTypeStructure === 'AUDAM ') {
      beneficiaire.regionId = this.currentStructure.idRegion;
      beneficiaire.departementId = this.currentStructure.idDepartement;
    } else if (this.currentStructure?.codeStructure === 'CSU') {
      beneficiaire.regionId = this.idregion;
      beneficiaire.departementId = this.iddepartement;
      beneficiaire.commune = this.libCommune;
    } else {
      beneficiaire.regionId = this.currentStructure?.idRegion;
      beneficiaire.departementId = this.currentStructure?.idDepartement;
    }

    if (this.currentStructure?.codeStructure === 'CSU') {
      beneficiaire.regionId = this.idregion;
      beneficiaire.departementId = this.iddepartement;
      beneficiaire.commune = this.libCommune;
    }
    if (beneficiaire.id !== undefined) {
      this.subscribeToSaveResponse(this.beneficiaireService.update(beneficiaire));
    } else {
      this.subscribeToSaveResponse(this.beneficiaireService.create(beneficiaire));
    }
  }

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

  trackTypeBeneficiaireById(index: number, item: ITypeBeneficiaire): number {
    return item.id!;
  }
  trackCotisationById(index: number, item: ICotisation): number {
    return item.id!;
  }

  trackTypePieceById(index: number, item: ITypePiece): number {
    return item.id!;
  }
  trackRelationById(index: number, item: IRelation): number {
    return item.id!;
  }
  trackAdhesionById(index: number, item: IAdhesion): number {
    return item.id!;
  }

  getHistorique(beneficiaireId: any): void {
    this.historiqueService.findBeneficiaireById(beneficiaireId).subscribe((resultEmplois: any) => {
      if (resultEmplois.body.length > 0) {
        const modalRef = this.modalService.open(HistoriqueDialogComponent, {
          size: 'xl',
          centered: true,
        });
        modalRef.componentInstance.historique = resultEmplois.body;
      } else {
        Swal.fire('Warning', "Ce bénéficiaire n'a pas d'historique", 'warning');
      }
    });
    //  modalRef.componentInstance.historique = emplois;
    // unsubscribe not needed because closed completes on modal close
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IBeneficiaire>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      () => this.onSaveSuccess(),
      () => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(beneficiaire: IBeneficiaire): void {
    this.editForm.patchValue({
      id: beneficiaire.id,
      code: beneficiaire.code,
      codeMutuelle: beneficiaire.codeMutuelle,
      nom: beneficiaire.nom,
      statut: beneficiaire.statut,
      prenom: beneficiaire.prenom,
      adresse: beneficiaire.adresse,
      dateNaissance: beneficiaire.dateNaissance,
      lieuNaissance: beneficiaire.lieuNaissance,
      telephone: beneficiaire.telephone,
      email: beneficiaire.email,
      sexe: beneficiaire.sexe,
      etat: beneficiaire.etat,
      photo: beneficiaire.photo,
      photoContentType: beneficiaire.photoContentType,
      numeroPiece: beneficiaire.numeroPiece,
      activitePrincipal: beneficiaire.activitePrincipal,
      structureId: this.stateStorageService.getUserInfos().idStructure,
      userUpdateId: this.stateStorageService.getUserInfos().id,
      dateInsert: beneficiaire.dateInsert ? beneficiaire.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: beneficiaire.dateUpdate ? beneficiaire.dateUpdate.format(DATE_TIME_FORMAT) : null,
      dateDebutc: beneficiaire.dateDebutc,
      dateFinc: beneficiaire.dateFinc,
      typeBeneficiaire: beneficiaire.typeBeneficiaire,
      titulaire: this.beneficiaire?.titulaire,
      typePiece: beneficiaire.typePiece,
      cotisation: beneficiaire.cotisation,
      trancheAge: beneficiaire.trancheAge,
      relation: beneficiaire.relation,
      autreRelation: beneficiaire.autreRelation,
      adherent: beneficiaire.adherent,
      enceinte: beneficiaire.enceinte,
      adhesion: beneficiaire.adhesion,
      aligner: beneficiaire.aligner,
      commune: beneficiaire.commune,
      createwhithadhesion: beneficiaire.createwhithadhesion,
    });

    if (this.currentStructure?.codeStructure === 'CSU') {
      // Load regions first
      this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe((res: HttpResponse<ILocalite[]>) => {
        this.regions = res.body ?? [];
        if (beneficiaire.regionId) {
          this.idregion = beneficiaire.regionId;
          // Now load departments for this region
          this.localiteService.findLocalitesByRattachement(beneficiaire.regionId).subscribe((resDept: HttpResponse<ILocalite[]>) => {
            this.departements = resDept.body ?? [];
            if (beneficiaire.departementId) {
              this.iddepartement = beneficiaire.departementId;
              // Now load communes for this department
              this.localiteService
                .findLocalitesByRattachement(beneficiaire.departementId)
                .subscribe((resCom: HttpResponse<ILocalite[]>) => {
                  this.communes = resCom.body ?? [];
                  if (beneficiaire.commune) {
                    this.libCommune = beneficiaire.commune;
                  } else {
                    this.libCommune = '';
                  }
                });
            } else {
              this.iddepartement = null;
              this.communes = [];
              this.libCommune = '';
            }
          });
        } else {
          this.idregion = null;
          this.departements = [];
          this.communes = [];
          this.iddepartement = null;
          this.libCommune = '';
        }
      });
    }

    // Initialize collections
    this.typeBeneficiairesSharedCollection = this.typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing(
      this.typeBeneficiairesSharedCollection,
      beneficiaire.typeBeneficiaire
    );

    this.cotisationsSharedCollection = this.cotisationService.addCotisationToCollectionIfMissing(
      this.cotisationsSharedCollection,
      beneficiaire.cotisation
    );

    this.relationsSharedCollection = this.relationService.addRelationToCollectionIfMissing(
      this.relationsSharedCollection,
      beneficiaire.relation
    );

    this.adhesionsSharedCollection = this.adhesionService.addAdhesionToCollectionIfMissing(
      this.adhesionsSharedCollection,
      beneficiaire.adhesion
    );

    this.titulairesSharedCollection = this.titulaireService.addTitulaireToCollectionIfMissing(
      this.titulairesSharedCollection,
      beneficiaire.titulaire
    );
  }

  protected loadRelationshipsOptions(): void {
    this.typeBeneficiaireService
      .query()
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

    this.cotisationService
      .query()
      .pipe(map((res: HttpResponse<ICotisation[]>) => res.body ?? []))
      .pipe(
        map((cotisations: ICotisation[]) =>
          this.cotisationService.addCotisationToCollectionIfMissing(cotisations, this.editForm.get('cotisation')!.value)
        )
      )
      .subscribe((cotisations: ICotisation[]) => (this.cotisationsSharedCollection = cotisations));

    this.relationService
      .query()
      .pipe(map((res: HttpResponse<IRelation[]>) => res.body ?? []))
      .pipe(
        map((relations: IRelation[]) =>
          this.relationService.addRelationToCollectionIfMissing(relations, this.editForm.get('relation')!.value)
        )
      )
      .subscribe((relations: IRelation[]) => (this.relationsSharedCollection = relations));

    this.adhesionService
      .query()
      .pipe(map((res: HttpResponse<IAdhesion[]>) => res.body ?? []))
      .pipe(
        map((adhesions: IAdhesion[]) =>
          this.adhesionService.addAdhesionToCollectionIfMissing(adhesions, this.editForm.get('adhesion')!.value)
        )
      )
      .subscribe((adhesions: IAdhesion[]) => (this.adhesionsSharedCollection = adhesions));

    this.titulaireService
      .query()
      .pipe(map((res: HttpResponse<ITitulaire[]>) => res.body ?? []))
      .pipe(
        map((titulaires: ITitulaire[]) =>
          this.titulaireService.addTitulaireToCollectionIfMissing(titulaires, this.editForm.get('titulaire')!.value)
        )
      )
      .subscribe((titulaires: ITitulaire[]) => (this.titulairesSharedCollection = titulaires));
  }

  protected createFromForm(): IBeneficiaire {
    return {
      ...new Beneficiaire(),
      id: this.editForm.get(['id'])!.value,
      code: this.editForm.get(['code'])!.value,
      codeMutuelle: this.editForm.get(['codeMutuelle'])!.value,
      nom: this.editForm.get(['nom'])!.value,
      statut: this.editForm.get(['statut'])!.value,
      prenom: this.editForm.get(['prenom'])!.value,
      adresse: this.editForm.get(['adresse'])!.value,
      dateNaissance: this.editForm.get(['dateNaissance'])!.value,
      lieuNaissance: this.editForm.get(['lieuNaissance'])!.value,
      telephone: this.editForm.get(['telephone'])!.value,
      email: this.editForm.get(['email'])!.value,
      sexe: this.editForm.get(['sexe'])!.value,
      etat: this.editForm.get(['etat'])!.value,
      photo: this.editForm.get(['photo'])!.value,
      photoContentType: this.editForm.get(['photoContentType'])!.value,
      numeroPiece: this.editForm.get(['numeroPiece'])!.value,
      activitePrincipal: this.editForm.get(['activitePrincipal'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      userInsertId: this.stateStorageService.getUserInfos().id,
      userUpdateId: this.stateStorageService.getUserInfos().id,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      dateDebutc: this.editForm.get(['dateDebutc'])!.value,
      dateFinc: this.editForm.get(['dateFinc'])!.value,
      typeBeneficiaire: this.editForm.get(['typeBeneficiaire'])!.value,
      titulaire: this.beneficiaire?.titulaire,
      typePiece: this.editForm.get(['typePiece'])!.value,
      cotisation: this.editForm.get(['cotisation'])!.value,
      trancheAge: this.editForm.get(['trancheAge'])!.value,
      relation: this.editForm.get(['relation'])!.value,
      autreRelation: this.editForm.get(['autreRelation'])!.value,
      adherent: this.editForm.get(['adherent'])!.value,
      enceinte: this.editForm.get(['enceinte'])!.value,
      adhesion: this.editForm.get(['adhesion'])!.value,
      aligner: this.editForm.get(['aligner'])!.value,
      commune: this.editForm.get(['commune'])!.value,
      createwhithadhesion: this.editForm.get(['createwhithadhesion'])!.value,
    };
  }
}
