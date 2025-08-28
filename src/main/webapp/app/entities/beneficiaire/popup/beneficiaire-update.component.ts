import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';
import { FormBuilder, Validators } from '@angular/forms';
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
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { NgbActiveModal, NgbCalendar, NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { AdhesionService } from 'app/entities/adhesion/service/adhesion.service';
import { TitulaireService } from 'app/entities/titulaire/service/titulaire.service';
import { ITitulaire } from 'app/entities/titulaire/titulaire.model';
import { AgeBen } from 'app/shared/model/ageBen';
import { ILocalite } from 'app/shared/model/localite.model';
import { LocaliteService } from 'app/entities/localite/localite.service';
import Swal from 'sweetalert2';
import { Statut } from 'app/entities/enumerations/statut.model';

@Component({
  selector: 'jhi-beneficiaire-update',
  templateUrl: './beneficiaire-update.component.html',
})
export class BeneficiaireUpdateBenefComponent implements OnInit {
  isSaving = false;
  titre?: string;

  beneficiaires: IBeneficiaire[] = [];

  typeBeneficiairesSharedCollection: ITypeBeneficiaire[] = [];

  typePiecesSharedCollection: ITypePiece[] = [];

  cotisationsSharedCollection: ICotisation[] = [];

  relationsSharedCollection: IRelation[] = [];

  adhesionsSharedCollection: IAdhesion[] = [];

  titulairesSharedCollection: ITitulaire[] = [];

  communes?: ILocalite[];
  departements?: ILocalite[];
  regions?: ILocalite[];
  localiteCommune?: ILocalite;

  idregion?: number;
  iddepartement?: number;

  idCotisation?: any;
  age: AgeBen = new AgeBen();
  keysd?: string;
  idA?: any;
  groupeNumber?: any;
  id?: number;
  keys?: string = '';
  keys1?: string = '';
  libCommune?: string = '';
  isFeminin = false;
  roleMetier?: string = '';

  @Input() beneficiaire?: IBeneficiaire;
  @Input() departement?: ILocalite;
  @Output() clickevent = new EventEmitter<string>();
  @Output() adhesion?: IAdhesion;

  editForm = this.fb.group({
    id: [],
    code: [],
    codeMutuelle: [],
    nom: [null, [Validators.required]],
    prenom: [null, [Validators.required]],
    adresse: [null, [Validators.required]],
    dateNaissance: [],
    lieuNaissance: [],
    telephone: [],
    email: [],
    sexe: [null, [Validators.required]],
    etat: [],
    photo: [],
    photoContentType: [],
    numeroPiece: [],
    activitePrincipal: [],
    structureId: this.stateStorageService.getUserInfos().idStructure,
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    typeBeneficiaire: [],
    titulaire: [],
    typePiece: [],
    trancheAge: [],
    cotisation: [],
    relation: [null, [Validators.required]],
    adherent: [],
    enceinte: [],
    adhesion: [],
    aligner: [],
    commune: [],
    statut: [],
  });

  communeOption: ILocalite | undefined;

  currentStructure?: any;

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
    protected titulaireService: TitulaireService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder,
    protected stateStorageService: StateStorageService,
    protected dataUtils: DataUtils,
    protected eventManager: EventManager,
    public activeModal: NgbActiveModal,
    protected localiteService: LocaliteService,
    protected router: Router
  ) {}

  ngOnInit(): void {
    this.currentStructure = this.stateStorageService.getUserInfos();
    this.config.maxDate = {
      year: this.calendar.getToday().year,
      month: this.calendar.getToday().month,
      day: this.calendar.getToday().day,
    };
    this.roleMetier = this.stateStorageService.getUserInfos().codeRoleMetier;

    this.titre = 'Ajouter un nouveau bénéficiaire';
    this.loadRelationshipsOptions();
    this.idA = this.activatedRoute.snapshot.paramMap.get('idGroupe');
    this.getAllRegion();
    // alert(this.departement?.libelle);
    if (this.currentStructure.codeStructure !== 'CSU') {
      this.getCommunesByDepartement();
    }
  }

  verifRegionAndDepartement(): void {
    if (this.currentStructure.codeStructure === 'CSU' && (!this.idregion || !this.iddepartement)) {
      Swal.fire('Veuillez renseignez la région et le département', 'Erreur ', 'error');
      return;
    }
  }

  onKeyUp(event: any): void {
    this.keys = event.target.value;
  }

  getSexe(): any {
    if (this.editForm.get('sexe')!.value === 'FEMININ') {
      this.isFeminin = true;
    } else {
      this.isFeminin = false;
    }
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
      console.log('age', this.age);
    } else if (m !== undefined && an !== undefined && Number(m) > Number(this.config.maxDate.month)) {
      this.age.annee = Number(this.config.maxDate.year) - Number(an) - 1;
      this.age.mois = 12 - Number(m) + Number(this.config.maxDate.month);
      console.log('age', this.age);
    }
  }

  onKeyUp1(event: any): void {
    this.keys1 = event.target.value;
  }

  previousState(): void {
    window.history.back();
  }

  /*  getAge(date:Date):number {
      const diff = Date.now() - date.getTime();
      const age = new Date(diff);
      return Math.abs(age.getUTCFullYear() - 1970);
  }*/
  //alert(getAge(new Date(1995, 12, 6))); //Date(année, mois, jour)

  save(): void {
    this.isSaving = true;
    const beneficiaire = this.createFromForm();
    beneficiaire.commune = this.libCommune;
    this.verifRegionAndDepartement();
    if (this.currentStructure?.codeTypeStructure === 'AUDAM ') {
      beneficiaire.regionId = this.currentStructure.idRegion;
      beneficiaire.departementId = this.currentStructure.idDepartement;
    } else if (this.currentStructure.codeStructure === 'CSU') {
      beneficiaire.regionId = this.idregion;
      beneficiaire.departementId = this.iddepartement;
      beneficiaire.commune = this.libCommune;
    } else {
      beneficiaire.regionId = this.currentStructure.idRegion;
      beneficiaire.departementId = this.currentStructure.idDepartement;
    }

    if (this.currentStructure.codeStructure === 'CSU') {
      beneficiaire.regionId = this.idregion;
      beneficiaire.departementId = this.iddepartement;
      beneficiaire.commune = this.libCommune;
    }
    //console.log(beneficiaire);
    console.log('current', this.currentStructure);
    console.log('roleMetier', beneficiaire);
    if (this.roleMetier === 'ROLE_ASSUREUR_UDAM' || this.roleMetier === 'INITIATIVE_GRATUITE_CSU') {
      beneficiaire.statut = Statut.VALIDE;
    } else {
      beneficiaire.statut = Statut.SAISI;
    }

    console.log(' beneficiaire.statut', beneficiaire.statut);
    this.subscribeToSaveResponse(this.beneficiaireService.create(beneficiaire));

    this.close();
    //this.router.navigate(['/beneficiaire', this.idA, 'groupe']);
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

  trackAdhesionById(index: number, item: IAdhesion): number {
    return item.id!;
  }

  trackTypePieceById(index: number, item: ITypePiece): number {
    return item.id!;
  }

  trackRelationById(index: number, item: IRelation): number {
    return item.id!;
  }

  close(): void {
    this.clickevent.emit('close');
    this.activeModal.dismiss('Cross click');
    this.activeModal.dismiss('Succès');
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

  getCommunesByDepartement(): void {
    if (this.currentStructure?.codeTypeStructure === 'AUDAM') {
      if (this.departement?.id) {
        this.localiteService.findLocalitesByRattachement(this.departement.id).subscribe((res: HttpResponse<ILocalite[]>) => {
          if (res.body) {
            this.communes = res.body;
          }
        });
      }
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IBeneficiaire>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      () => this.onSaveSuccess(),
      () => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    console.log('emit', this.clickevent.emit());

    this.clickevent.emit('success ajout');
    this.activeModal.dismiss('Cross click');
    //this.previousState();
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
      typeBeneficiaire: this.beneficiaire?.typeBeneficiaire,
      titulaire: this.beneficiaire?.titulaire,
      typePiece: beneficiaire.typePiece,
      trancheAge: beneficiaire.trancheAge,
      cotisation: this.beneficiaire?.cotisation,
      relation: beneficiaire.relation,
      adherent: beneficiaire.adherent,
      enceinte: beneficiaire.enceinte,
      aligner: beneficiaire.aligner,
      adhesion: this.beneficiaire?.adhesion,
    });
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
      typeBeneficiaire: this.beneficiaire?.typeBeneficiaire,
      titulaire: this.beneficiaire?.titulaire,
      typePiece: this.editForm.get(['typePiece'])!.value,
      trancheAge: this.editForm.get(['trancheAge'])!.value,
      cotisation: this.beneficiaire?.cotisation,
      relation: this.editForm.get(['relation'])!.value,
      adherent: this.editForm.get(['adherent'])!.value,
      enceinte: this.editForm.get(['enceinte'])!.value,
      aligner: this.editForm.get(['aligner'])!.value,
      adhesion: this.beneficiaire?.adhesion,
    };
  }
}
