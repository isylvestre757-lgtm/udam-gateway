import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { combineLatest, Observable, Subject, Subscription } from 'rxjs';
import { debounceTime, finalize, map } from 'rxjs/operators';
import * as dayjs from 'dayjs';
import { IConvention, Convention } from '../convention.model';
import { ConventionService } from '../service/convention.service';
import { NgbAlert, NgbDateParserFormatter, NgbDatepickerConfig, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { PrestataireComponent } from '../popup/prestataire.component';
import { IInfosPrestataire } from 'app/shared/model/infos-prestataire';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IInfosconvention, infosConvention } from 'app/shared/model/infos-convention.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { LocaliteService } from 'app/entities/localite/localite.service';
import { TypeLocaliteService } from 'app/entities/type-localite/type-localite.service';
import { TypeStructureService } from 'app/entities/type-structure/type-structure.service';
import { CATEGORIE_PRESTATAIRE } from 'app/app.constants';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { IPrestataireLocalisation } from 'app/shared/model/prestataire-localisation';
import { ILocalite } from 'app/shared/model/localite.model';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { EventManager } from '@angular/platform-browser';
import { EventWithContent } from 'app/core/util/event-manager.service';
import { AlertError } from 'app/shared/alert/alert-error.model';
import { ConventionForfait, IConventionForfait } from 'app/entities/convention-forfait/convention-forfait.model';
import { ConventionForfaitService } from 'app/entities/convention-forfait/service/convention-forfait.service';
import { IInfosConventionForfait } from 'app/shared/model/infos-convention-forfait.model';
import { IForfait } from 'app/shared/model/forfait.model';
import { DocumentAdministratifService } from 'app/entities/document-administratif/service/document-administratif.service';
import { IDocumentAdministratif } from 'app/entities/document-administratif/document-administratif.model';
import { PieceAdministrativeComponent } from '../piece-administrative';
import { DocumentAdministratifDeleteDialogComponent } from 'app/entities/document-administratif/delete/document-administratif-delete-dialog.component';
import { IInfosConventionPaquetBen, InfosConventionPaquetBen } from 'app/shared/model/infos-convention-paquetBen.model';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
import { MutuelleService } from 'app/entities/mutuelle/service/mutuelle.service';
import { PrestataireService } from 'app/entities/prestataire';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { IPaquetSoin } from 'app/entities/paquet-soin/paquet-soin.model';
import Swal from 'sweetalert2';
import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';
import { IPaquetSoinUnitePrestation } from 'app/entities/paquet-soin-service-offert/paquet-soin-unite-prestation.model';
import { PaquetSoinUnitePrestationService } from 'app/entities/paquet-soin-service-offert/service/paquet-soin-unite-prestation.service';
import { ICritereRechercheUnitePrestation } from 'app/shared/model/critere-recherche-unite-prestation.model';
import { IUniteprestationPrestation } from 'app/shared/model/uniteprestation-prestation.model';
import { UniteprestationPrestationService } from 'app/entities/uniteprestation-prestation';
import { ICritereRecherchePrestation } from 'app/shared/model/critere-recherche-prestation.model';
import { IPrestation, Prestation } from 'app/entities/forfait/prestation.model';
import { ConventionPaquetBen } from 'app/entities/convention-paquetBen/convention-paquetBen.model';
import { IConventionPaquetBen } from '../../convention-paquetBen/convention-paquetBen.model';
import { ConventionPaquetPrestationComponent } from '../popup/convention-paquet-unite-prestation.component';
import { IPrestaionExclueConvention, PrestaionExclueConvention } from 'app/shared/model/prestation-exclue-convention';
import { ConventionWithExclusion, IConventionWithExclusion } from 'app/shared/model/convention-with-exclusion';

@Component({
  selector: 'jhi-convention-update',
  templateUrl: './convention-update.component.html',
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
  styleUrls: ['./convention-update.scss'],
})
export class ConventionUpdateComponent implements OnInit {
  typeMessage?: string;
  _success = new Subject<string>();
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  prestationNonChoisi?: IPrestation[] = [];

  documentsAdministratif?: IDocumentAdministratif[];
  listUniteByPaquet?: IPaquetSoinUnitePrestation[];
  listPrestatByUnite?: IUniteprestationPrestation[];
  listUnites?: IUnitePrestation[];
  convention?: IConvention;
  infosConvention!: IInfosconvention;
  title!: string;
  paquetSoinUnitePrestations?: IPaquetSoinUnitePrestation[];
  unitePrestationPrestations?: IUniteprestationPrestation[];
  prestataireLocalisation: IPrestataireLocalisation | undefined;

  presationExclueConvention?: IPrestaionExclueConvention;
  presationExclueConventionList?: IPrestaionExclueConvention[];

  conventionWithExcusion?: IConventionWithExclusion;

  typestructures?: ITypeStructure[];
  typestructuresCategorie?: ITypeStructure[];

  structures?: IStructure[];

  id_structure_connect?: number;
  commune?: ILocalite;
  typeStructuresPrestataire?: ITypeStructure[] | null;
  typeStructure?: ITypeStructure;
  typeStructureId?: number;

  v_region?: ILocalite | null;
  v_departement?: ILocalite | null;
  regions?: ILocalite[] | null;
  departement?: ILocalite;
  departements?: ILocalite[] | null;

  prestataire?: IPrestataire;

  prestataires?: IPrestataire[] | null;
  typePrestataires?: ITypePrestataire[];
  prestataires_initial?: IPrestataire[] | null;

  localitesDept?: ILocalite[];
  communes?: ILocalite[];
  localitesCommune?: ILocalite[];
  CODE_REGION = 'RG';
  CODE_DEPARTEMENT = 'DP';
  CODE_COMMUNE = 'CM';

  type?: ITypeStructure;

  CODE_CATEGORIE = 'PRESTATAIRE';
  conventionId: any;
  isSaving = false;
  modalRef?: NgbModalRef;

  fileName = '';
  totalItemsD = 0;
  totalItemsF = 0;
  totalItemsA = 0;
  // itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  typeFact?: string | null = null;

  error: any;
  success: any;
  eventSubscriber!: Subscription;
  routeData: any;
  links: any;
  assureur!: IMutuelle | null;
  previousPage: any;
  reverse: any;
  allItemsSelected = false;
  nbreService!: string;
  firstPagin = 0;
  dateDebutPeriode?: dayjs.Dayjs | null;
  dateFinPeriode?: dayjs.Dayjs | null;

  forfaitsByPaquetSoins!: any[];
  editForm = this.fb.group({
    id: [],
    // dateInsert: [],
    dateEnregistrement: [],
    userInsertId: [],
    caution: [],
    etat: [],
    denomination: [],
    structurePrestataireId: [null, [Validators.required]],
    structureAssureurId: [],
    dateDebutPeriode: [],
    dateFinPeriode: [],
  });

  constructor(
    protected localiteService: LocaliteService,
    protected typeLocaliteService: TypeLocaliteService,
    protected typeStructureService: TypeStructureService,
    private stateStorageService: StateStorageService,
    protected forfaitConventionService: ConventionForfaitService,
    protected documentAdministratifService: DocumentAdministratifService,

    protected paquetSoinUnitePrestationService: PaquetSoinUnitePrestationService,
    protected unitePrestationPrestationService: UniteprestationPrestationService,
    // protected jhiAlertService: JhiAlertService,
    protected mutuelleService: MutuelleService,
    protected prestataireService: PrestataireService,
    // ,protected typeBeneficiaireService: TypeBeneficiaireService,

    private modalService: NgbModal,
    config: NgbDatepickerConfig,
    protected conventionService: ConventionService,
    protected activatedRoute: ActivatedRoute,
    protected dataUtils: DataUtils,
    protected eventManager: EventManager,
    protected fb: FormBuilder
  ) {
    this.regions = [];
    this.departements = [];
    this.prestataires = [];
    this.typeStructuresPrestataire = [];

    this.isSaving = false;
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure à afficher
  }

  ngOnInit(): void {
    this.initMessage();
    this.infosConvention = new infosConvention();
    this.infosConvention.infosConventionForfait = [];
    this.infosConvention.infosConventionPaquetBen = [];
    this.infosConvention.forfaitsChoisis = [];
    this.infosConvention.paquetBensChoisis = [];
    this.documentsAdministratif = [];
    this.infosConvention.typeFacturation = null;
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure à afficher

    this.activatedRoute.data.subscribe(({ convention }) => {
      if (this.id_structure_connect) {
        this.mutuelleService.findByStructure(this.id_structure_connect).subscribe((res: HttpResponse<IMutuelle>) => {
          this.assureur = res.body;
        });
      }
      // BIG - INFOS TYPESTRUCTURE
      this.typeStructureService.findByCodeCategorie(CATEGORIE_PRESTATAIRE).subscribe((res: HttpResponse<ITypeStructure[]>) => {
        // this.typeStructuresPrestataire = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
        this.typeStructuresPrestataire = res.body;
      });

      if (convention.id !== undefined && convention.id !== null) {
        this.title = ' Modification ';

        this.convention = convention;
        this.infosConvention = convention;
        if (convention.structurePrestataireId) {
          this.conventionService.findPrestataireById(convention.structurePrestataireId).subscribe(
            (res: HttpResponse<IPrestataireLocalisation>) => {
              if (res.body !== null) {
                this.prestataireLocalisation = res.body;
              }
            },
            (res: HttpErrorResponse) => this.onErrorLoad(res.message)
          );
          /* this.conventionService.findDocumentAsministratifByproprietatire(convention.id).subscribe(
                              (res: HttpResponse<IDocumentAdministratif[]>) => {
                               console.log(' res.body', res.body);
                                if (res.body !== null) {
                                  this.documentsAdministratif = res.body;
                                  console.log('  this.documentAdministratif',  this.documentsAdministratif);
                                }
                              },
                              (res: HttpErrorResponse) => this.onErrorLoad(res.message)
                           );*/
        }

        if (this.convention!.structurePrestataireId !== undefined && this.convention!.structurePrestataireId !== null) {
          this.prestataireService.find(this.convention!.structurePrestataireId).subscribe((res: HttpResponse<IPrestataire>) => {
            this.convention!.prestataire = res.body;

            if (this.convention!.prestataire !== null && this.convention!.prestataire !== undefined) {
              if (this.convention!.prestataire.region !== undefined && this.convention!.prestataire.region !== null) {
                this.v_region = this.convention!.prestataire.region;
                this.getDepartementsByRegion(this.v_region?.id);
                // console.log(':::::::::::::::::::::::this.v_region::::::::::::::::::::::::: ', this.v_region);
              }

              if (this.convention!.prestataire.departement !== undefined && this.convention!.prestataire.departement !== null) {
                this.v_departement = this.convention!.prestataire.departement;
                // console.log(':::::::::::::::::::::::this.v_departement::::::::::::::::::::::::: ', this.v_departement);
              }

              if (this.convention?.prestataire?.structure?.type !== undefined && this.convention.prestataire.structure.type !== null) {
                this.typeStructure = this.convention.prestataire.structure.type;
                this.getPrestataireByTypeStructure(this.typeStructure.id!);
                this.prestataire = this.convention.prestataire;
              }
            }

            //this.infosConvention.structurePrestataireId = this.convention.prestataire!.id;
            convention.structurePrestataireId = this.convention!.prestataire!.id;
            this.infosConvention.structurePrestataireId = this.convention!.prestataire!.id;

            // }
          });
        }

        this.updateForm(convention);

        if (this.infosConvention.typeFacturation === 'FORFAITAIRE') {
          //  alert(this.infosConvention.typeFacturation);
          this.forfaitConventionService.queryForfaitByConvention(convention.id).subscribe((res: HttpResponse<IConventionForfait[]>) => {
            if (res.body !== null) {
              if (res.body !== undefined && res.body !== null) {
                this.infosConvention.forfaitsChoisis = res.body;
                this.infosConvention.id = convention.id;
                this.infosConvention.denomination = convention.denomination;
                this.infosConvention.caution = convention.caution;
                this.infosConvention.dateDebutPeriode = convention.dateDebutPeriode;
                this.infosConvention.dateFinPeriode = convention.dateFinPeriode;
                this.infosConvention.structureAssureurId = convention.structureAssureurId;
                this.infosConvention.etat = convention.etat;
                this.infosConvention.typeFacturation = convention.typeFacturation;
                this.infosConvention.structurePrestataireId = convention.structurePrestataireId;
              }
            }
            this.handleNavigationF();
          });
        } else if (this.infosConvention.typeFacturation === 'PARACTE') {
          //  alert('PARACTE')
          this.handleNavigationA();

          this.forfaitConventionService.queryPaquetBenByConvention(convention.id).subscribe((res: HttpResponse<IConventionForfait[]>) => {
            if (res.body !== null) {
              if (res.body !== undefined && res.body !== null) {
                this.infosConvention.paquetBensChoisis = res.body;
                this.infosConvention.id = convention.id;
                this.infosConvention.denomination = convention.denomination;
                this.infosConvention.caution = convention.caution;
                this.infosConvention.dateDebutPeriode = convention.dateDebutPeriode;
                this.infosConvention.dateFinPeriode = convention.dateFinPeriode;
                this.infosConvention.structureAssureurId = convention.structureAssureurId;
                this.infosConvention.etat = convention.etat;
                this.infosConvention.typeFacturation = convention.typeFacturation;
                this.infosConvention.structurePrestataireId = convention.structurePrestataireId;

                this.loadForOrPaq();
              }
            }
          });
        }
      } else {
        this.title = ' Ajout';
        //console.log('dans le else', convention.id);
        const today = dayjs().startOf('day');
        this.infosConvention.dateInsert = today;
        this.presationExclueConventionList = [];

        this.handleNavigationF();

        this.handleNavigationA();

        // console.log("I'm hereee boy", this.infosConvention.infosConventionPaquetBen);
      }
    });

    this.getRegions();
    this.getDepartements();
  }

  getTypestructuresCategorie(id: number): void {
    // Filtrer Type Structures
    this.typestructuresCategorie = [];
    if (this.typestructures !== undefined) {
      this.typestructuresCategorie = this.typestructures.filter(typestructure => typestructure?.categorie?.id === id);
    }
  }

  getRegions(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe((res: HttpResponse<ILocalite[]>) => {
      // this.regions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));

      this.regions = res.body;
    });
  }

  getDepartements(): void {
    this.localiteService.findLocalitesByType(this.CODE_DEPARTEMENT).subscribe((res: HttpResponse<ILocalite[]>) => {
      // this.departements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
      this.departements = res.body;
    });
    // console.log('Dans getDepartements ');
  }

  trackRegionById(index: number, item: ILocalite): any {
    return item.id;
  }
  trackStructureById(index: number, item: IStructure): any {
    return item.id;
  }

  trackTypeBeneficiaireById(index: number, item: ITypeBeneficiaire): any {
    return item.id;
  }

  trackTypeStructureById(index: number, item: ITypeStructure): any {
    return item.id;
  }

  trackPrestataireById(index: number, item: IPrestataire): any {
    return item.id;
  }

  getPrestataireByTypeStructure(typeStructureId: number): void {
    if (typeStructureId !== undefined) {
      this.typeStructureId = typeStructureId;

      this.convention!.prestataire = null;
      this.conventionService.queryPrestataireByTypeStructure(typeStructureId).subscribe((res: HttpResponse<IPrestataire[]>) => {
        this.prestataires = res.body;
        //   this.prestataires = res.body  .sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
      });
      // console.log('Dans getPrestataireByTypeStructure ');
    }
  }

  getDepartementsByRegion(idRegion: any): void {
    if (idRegion !== undefined) {
      this.v_departement = null;
      this.localiteService.findLocalitesByRattachement(idRegion).subscribe((res: HttpResponse<ILocalite[]>) => {
        this.departements = res.body;
      });

      if (this.typeStructure?.id !== undefined && this.typeStructure.id !== null) {
        this.getPrestataireByTypeStructureAndRegion(this.typeStructure.id, idRegion);
      } else {
        this.prestataires = null;
      }
    }
    // console.log('Dans getDepartementsByRegion ');
  }

  getPrestataireByTypeStructureAndRegion(typeStructrureId: any, idRegion: any): void {
    if (typeStructrureId !== undefined && idRegion !== undefined && typeStructrureId !== null && idRegion !== null) {
      this.conventionService
        .queryPrestataireDepartementAndTypeStructure(typeStructrureId, idRegion)
        .subscribe((res: HttpResponse<IPrestataire[]>) => {
          this.prestataires = res.body;
          this.prestataires_initial = this.prestataires;
          this.convention!.structurePrestataireId = this.prestataire!.id;
          this.infosConvention.structurePrestataireId = this.prestataire!.id;

          // BIG - SI DEPARTEMENT CHOISI -> FILTRER
          console.log('bbbbb', this.prestataires);
          if (this.v_departement?.id !== undefined && this.v_departement.id !== null) {
            // this.getPrestataireByDepartement(this.v_departement.id);
          }
        });
    }
    // console.log('Dans getPrestataireByTypeStructureAndRegion ');
  }
  getPrestataireByRegion(idRegion: number): void {
    if (idRegion !== undefined && idRegion !== null) {
      // this.factureGlobaleService.queryPrestataireByRegion(idRegion).subscribe((res: HttpResponse<IPrestataire[]>) => {
      //     this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
      // });
    }
    // console.log('Dans getPrestataireByRegion ');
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
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  validationA(): boolean {
    if (
      this.infosConvention.denomination === undefined ||
      this.infosConvention.denomination === null ||
      this.infosConvention.denomination?.trim() === ''
    ) {
      return false;
    }

    if (this.infosConvention.structurePrestataireId === undefined || this.infosConvention.structurePrestataireId === null) {
      return false;
    }

    if (this.infosConvention.dateDebutPeriode === undefined || this.infosConvention.dateDebutPeriode === null) {
      return false;
    }

    if (this.infosConvention.dateFinPeriode === undefined || this.infosConvention.dateFinPeriode === null) {
      return false;
    }

    if (
      this.infosConvention.paquetBensChoisis?.length === undefined ||
      this.infosConvention.paquetBensChoisis?.length === null ||
      this.infosConvention.paquetBensChoisis?.length === 0
    ) {
      return false;
    }

    this.infosConvention.denomination = this.infosConvention.denomination?.trim();
    return true;
  }

  validationf(): boolean {
    if (
      this.infosConvention.denomination === undefined ||
      this.infosConvention.denomination === null ||
      this.infosConvention.denomination?.trim() === ''
    ) {
      return false;
    }

    if (
      this.infosConvention.typeFacturation === undefined ||
      this.infosConvention.typeFacturation === null ||
      this.infosConvention.typeFacturation?.trim() === ''
    ) {
      return false;
    }

    if (this.infosConvention.structurePrestataireId === undefined || this.infosConvention.structurePrestataireId === null) {
      return false;
    }

    if (this.infosConvention.dateDebutPeriode === undefined || this.infosConvention.dateDebutPeriode === null) {
      return false;
    }

    if (this.infosConvention.dateFinPeriode === undefined || this.infosConvention.dateFinPeriode === null) {
      return false;
    }

    if (
      this.infosConvention.forfaitsChoisis?.length === undefined ||
      this.infosConvention.forfaitsChoisis?.length === null ||
      this.infosConvention.forfaitsChoisis?.length === 0
    ) {
      return false;
    }
    this.infosConvention.denomination = this.infosConvention.denomination?.trim();
    return true;
  }

  loadForOrPaq(event?: any): void {
    if (event) {
      this.typeFact = event.target.value;
    }

    if (this.infosConvention.infosConventionPaquetBen !== null && this.infosConvention.infosConventionPaquetBen !== undefined) {
      if (
        this.infosConvention.paquetBensChoisis !== null &&
        this.infosConvention.paquetBensChoisis !== undefined &&
        this.infosConvention.paquetBensChoisis.length > 0
      ) {
        console.log('paq', this.infosConvention.infosConventionPaquetBen);
        console.log('paqchose', this.infosConvention.paquetBensChoisis);

        for (let index = 0; index < this.infosConvention.infosConventionPaquetBen.length; index++) {
          const element = this.infosConvention.infosConventionPaquetBen[index];
          console.log(element);

          this.infosConvention.paquetBensChoisis.forEach((p: any) => {
            //p = p as IConventionPaquetBen;

            if (p.idTB === null || p.idTB === undefined) {
              if (p.paquetBenId === element.idPs) {
                console.log('dedans', p);
                element.isChecked = true;
                //console.log('dedans', element);
                return;
              }
            } else {
              if (p.paquetBenId === element.idPs && p.idTB === element.idTB) {
                console.log('dedans', p);
                element.isChecked = true;
                //console.log('dedans', element);
                return;
              }
            }
          });
        }
      } else {
        this.infosConvention.paquetBensChoisis = [];

        this.infosConvention.infosConventionPaquetBen.forEach(el => {
          el.isChecked = true;
          el.paquetBenId = el.idPs;

          this.infosConvention.paquetBensChoisis?.push(el as InfosConventionPaquetBen);
        });
      }
    } else {
      window.location.reload();
    }
  }

  voirUniteEtPresta(paquet: IInfosConventionPaquetBen): NgbModalRef {
    this.isSaving = true;
    this.modalRef = this.modalService.open(ConventionPaquetPrestationComponent, {
      size: 'xl',
      backdrop: 'static',
      centered: true,
    });

    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.paquetBenef = paquet;
    contentComponentInstance.prestationNonChoisi = this.prestationNonChoisi;

    this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
      this.isSaving = false;

      if (emit === 'Succès') {
        this.prestationNonChoisi = contentComponentInstance.prestationNonChoisi;
        this.prestationNonChoisi?.forEach(p => {
          if (p.id !== null) {
            this.presationExclueConvention = new PrestaionExclueConvention();
            this.presationExclueConvention.prestationId = p.id;
            this.presationExclueConvention.paquetId = paquet.idPs;
            this.presationExclueConvention.conventionId = 0;
            this.presationExclueConventionList?.push(this.presationExclueConvention);
          }
        });
      }
      if (emit === 'error') {
        Swal.fire('ATTENTION', "Aucune prestation n'a été exclue", 'warning');
      }
    });
    return this.modalRef;
  }

  loadPageF(page?: number, dontNavigate?: boolean): void {
    // console.log("dans load",this.convention?.id);
    if (this.infosConvention?.id !== undefined) {
      this.conventionId = this.infosConvention.id;
    } else {
      this.conventionId = 0;
    }
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.conventionService
      .queryForfaitsByStructure({
        structureId: this.stateStorageService.getUserInfos().idStructure,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 4,
        sort: this.sort(),
      })
      .subscribe((res: HttpResponse<IForfait[]>) => {
        this.isLoading = false;
        this.onSuccessf(res.body, res.headers, pageToLoad);
      });
  }

  loadPageA(page?: number, dontNavigate?: boolean): void {
    // console.log("dans load",this.convention?.id);
    if (this.infosConvention?.id !== undefined) {
      this.conventionId = this.infosConvention.id;
    } else {
      this.conventionId = 0;
    }
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.conventionService
      .queryPaquetBenByTbAndStructure({
        structureId: this.stateStorageService.getUserInfos().idStructure,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 4,
        sort: this.sort(),
      })
      .subscribe((res: HttpResponse<IInfosConventionPaquetBen[]>) => {
        this.isLoading = false;
        this.onSuccessA(res.body, res.headers, pageToLoad);
      });
  }

  loadPageD(page?: number, dontNavigate?: boolean): void {
    // console.log("dans load",this.convention?.id);
    if (this.infosConvention?.id !== undefined) {
      this.conventionId = this.infosConvention.id;
    } else {
      this.conventionId = 0;
    }
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.documentAdministratifService
      .findByProprietaire({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
        id: this.conventionId,
        typeEntite: 'CONVENTION',
      })
      .subscribe(
        (res: HttpResponse<IDocumentAdministratif[]>) => {
          this.isLoading = false;
          this.onSuccessad(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  add(event: any, forfait: any): void {
    if (event.target.checked === true) {
      forfait.isChecked = true;
      if (this.infosConvention.forfaitsChoisis !== undefined) {
        forfait.forfaitId = forfait.id;
        this.infosConvention.forfaitsChoisis.push(forfait);
      }
    } else {
      this.allItemsSelected = false;
      if (this.infosConvention.forfaitsChoisis !== undefined) {
        for (let i = 0; i < this.infosConvention.forfaitsChoisis.length; i++) {
          if (this.infosConvention.forfaitsChoisis[i].forfaitId === forfait.id) {
            forfait.isChecked = false;
            this.infosConvention.forfaitsChoisis.splice(i, 1);
            break;
          }
        }
      }
    }
  }

  loadUnite(id?: number, page?: number): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.paquetSoinUnitePrestationService
      .queryUnitePrestationsByPaquetSoinsDetails({
        paquetSoinId: id,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 4,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IPaquetSoinUnitePrestation[]>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers, pageToLoad);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  loadPresta(id: number, page?: number): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.unitePrestationPrestationService.queryPrestationsByUnite(id).subscribe(
      (res: HttpResponse<IUniteprestationPrestation[]>) => {
        this.isLoading = false;
        if (res.body) {
          this.unitePrestationPrestations = res.body;
        }
        //  this.onSuccessPresta(res.body, res.headers, pageToLoad);
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  /* showUnitePrestation(event: any, paquetBen: any): void {
    this.listUniteByPaquet=[];
    paquetBen.isChecked=true;
    //alert(paquetBen.idPs);
    this.loadUnite(paquetBen.idPs);
  }

  
  showPrestation(unite: any): void {
    this.listPrestatByUnite=[];
    //alert(paquetBen.idPs);
    this.loadPresta(unite.id);
  }*/

  addAll(event: any): void {
    if (event.target.checked === true) {
      this.infosConvention.infosConventionPaquetBen?.forEach(e => {
        e.paquetBenId = e.idPs;
        e.isChecked = true;
        this.infosConvention.paquetBensChoisis?.push(e);
      });
    }
    if (event.target.checked === false) {
      this.infosConvention.infosConventionPaquetBen?.forEach(e => {
        e.paquetBenId = e.idPs;
        e.isChecked = false;

        for (let i = 0; i < this.infosConvention.paquetBensChoisis!.length; i++) {
          if (this.infosConvention.paquetBensChoisis![i].paquetBenId === e.idPs) {
            this.infosConvention.paquetBensChoisis!.splice(i, 1);
          }
        }
      });
    }
    console.log(this.infosConvention.paquetBensChoisis);
  }

  add1(event: any, paquetBen: any): void {
    //console.log('event', event.target.checked);

    if (event.target.checked === true) {
      if (this.infosConvention.paquetBensChoisis !== undefined && this.infosConvention.paquetBensChoisis !== null) {
        paquetBen.paquetBenId = paquetBen.idPs;
        paquetBen.isChecked = true;
        paquetBen.strustureId;
        this.infosConvention.paquetBensChoisis.push(paquetBen);

        //this.infosConvention.paquetBensChoisis.forEach(e => {});
      }
    } else {
      this.allItemsSelected = false;
      if (this.infosConvention.paquetBensChoisis !== undefined) {
        if (this.convention?.id === null || this.convention?.id === undefined) {
          for (let i = 0; i < this.infosConvention.paquetBensChoisis.length; i++) {
            if (this.infosConvention.paquetBensChoisis[i].idPs === paquetBen.idPs) {
              paquetBen.isChecked = false;
              this.infosConvention.paquetBensChoisis.splice(i, 1);
            }
          }
        } else {
          for (let i = 0; i < this.infosConvention.paquetBensChoisis.length; i++) {
            if (this.infosConvention.paquetBensChoisis[i].paquetBenId === paquetBen.idPs) {
              paquetBen.isChecked = false;
              this.infosConvention.paquetBensChoisis.splice(i, 1);
            }
          }
        }

        //console.log('logggg', this.infosConvention.paquetBensChoisis);
      }
    }
  }

  /* addU(event: any, unite: any): void {
    if (event.target.checked === true) {
      unite.isChecked = true;
      if (this.infosConvention.uniteChoisis !== undefined) {
        unite.paquetBenId = unite.id;
       // this.infosConvention.uniteChoisis.push(unite);
        console.log(' this.infosConvention.paquetBensChoisis', this.infosConvention.paquetBensChoisis);
      }
      console.log(' this.infosConvention.paquetBensChoisis', this.infosConvention.paquetBensChoisis);
    } else {
      this.allItemsSelected = false;
      if (this.infosConvention.paquetBensChoisis !== undefined) {
        for (let i = 0; i < this.infosConvention.paquetBensChoisis.length; i++) {
          if (this.infosConvention.paquetBensChoisis[i].paquetBenId === unite.id) {
            unite.isChecked = false;
            this.infosConvention.paquetBensChoisis.splice(i, 1);
            break;
          }
        }
      }
    }
  }*/

  saveF(): void {
    if (
      this.infosConvention?.dateDebutPeriode !== undefined &&
      this.infosConvention?.dateDebutPeriode &&
      this.infosConvention?.dateFinPeriode &&
      this.infosConvention?.dateDebutPeriode > this.infosConvention?.dateFinPeriode
    ) {
      // console.log("date deb supérieur")
      alert('La date de début période doit être inférieure à la date de fin période');
      this.isSaving = false;
      //   console.log("   this.isSaving",   this.isSaving)
    } else {
      this.isSaving = true;
      const convention = this.createFromForm();
      if (convention.id !== undefined) {
        if (
          this.infosConvention.infosConventionForfait !== undefined &&
          this.infosConvention.forfaitsChoisis?.length !== undefined &&
          this.infosConvention.forfaitsChoisis?.length !== null &&
          this.infosConvention.forfaitsChoisis?.length !== 0
        ) {
          for (const forfait of this.infosConvention.infosConventionForfait) {
            for (const forfaitChoisi of this.infosConvention.forfaitsChoisis) {
              if (forfait.id === forfaitChoisi.forfaitId) {
                forfait.isChecked = true;
              }
            }
          }
        }

        this.infosConvention.userUpdateId = this.stateStorageService.getUserInfos().id;
        this.infosConvention.userInsertId = this.stateStorageService.getUserInfos().id;
        if (this.infosConvention.caution === undefined) {
          this.infosConvention.caution = 0;
        }
        this.subscribeToSaveResponse(this.conventionService.updateF(this.infosConvention));
      } else {
        this.infosConvention.userInsertId = this.stateStorageService.getUserInfos().id;
        this.infosConvention.structureAssureurId = this.stateStorageService.getUserInfos().idStructure;
        this.infosConvention.typeFacturation = this.typeFact;
        if (this.infosConvention.caution === undefined) {
          this.infosConvention.caution = 0;
        }
        this.subscribeToSaveResponse(this.conventionService.createF(this.infosConvention));
      }
    }
  }

  saveA(): void {
    if (
      this.infosConvention?.dateDebutPeriode !== undefined &&
      this.infosConvention?.dateDebutPeriode &&
      this.infosConvention?.dateFinPeriode &&
      this.infosConvention?.dateDebutPeriode > this.infosConvention?.dateFinPeriode
    ) {
      alert('La date de début période doit être inférieure à la date de fin période');
      this.isSaving = false;
    }

    this.isSaving = true;
    const convention = this.createFromForm();

    if (convention.id !== undefined && convention.id !== null) {
      if (
        this.infosConvention.infosConventionPaquetBen !== undefined &&
        this.infosConvention.paquetBensChoisis?.length !== undefined &&
        this.infosConvention.paquetBensChoisis?.length !== null &&
        this.infosConvention.paquetBensChoisis?.length !== 0
      ) {
        for (const paquetBen of this.infosConvention.infosConventionPaquetBen) {
          for (const paquetBenChoisi of this.infosConvention.paquetBensChoisis) {
            if (paquetBen.id === paquetBenChoisi.idPs) {
              paquetBen.isChecked = true;
            }
          }
        }
      }
      if (this.infosConvention.caution === undefined) {
        this.infosConvention.caution = 0;
      }
      this.infosConvention.userUpdateId = this.stateStorageService.getUserInfos().id;
      this.infosConvention.userInsertId = this.stateStorageService.getUserInfos().id;

      console.log('conv', this.infosConvention);

      this.subscribeToSaveResponse(this.conventionService.updateA(this.infosConvention));
    } else {
      this.infosConvention.typeFacturation = this.typeFact;
      this.infosConvention.structureAssureurId = this.stateStorageService.getUserInfos().idStructure;
      this.infosConvention.userInsertId = this.stateStorageService.getUserInfos().id;
      if (this.infosConvention.caution === undefined || this.infosConvention.caution === null) {
        this.infosConvention.caution = 0;
      }
      if (this.presationExclueConventionList!.length > 0) {
        this.conventionWithExcusion = new ConventionWithExclusion();

        this.conventionWithExcusion.infosConventionDto = this.infosConvention;
        this.conventionWithExcusion.prestationExclueConventionDTOList = this.presationExclueConventionList;
        //console.log('tosave', this.conventionWithExcusion);

        this.subscribeToSaveResponse(this.conventionService.createAWithExclusion(this.conventionWithExcusion));
      } else {
        //console.log('tosave', this.infosConvention);

        this.subscribeToSaveResponse(this.conventionService.createA(this.infosConvention));
      }
    }
  }

  previousState(): void {
    window.history.back();
  }

  ajoutPiece(): any {
    this.isSaving = true;
    const convention = this.createFromForm();
    if (convention.id === undefined) {
      // this.jhiAlertService.error('Vous devez dabord enregistrer l\'entreprise.', null, null);
      this.isSaving = false;
      return;
    }
    this.isSaving = false;
    this.modalRef = this.modalService.open(PieceAdministrativeComponent, {
      size: 'lg',
      centered: true,
    });
    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.idProprietaire = convention.id;
    contentComponentInstance.typeEntite = 'CONVENTION';

    this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
      if (emit === 'success ajout') {
        this.afficheMessage('Ajout document administratif effectué avec succès', 'success');
        this.documentsAdministratif?.push(this.modalRef?.componentInstance.piece);
        this.isSaving = false;
      } else if (emit === 'echec ajout') {
        this.afficheMessage('Echec ajout document administratif.', 'danger');
        this.isSaving = false;
      }
      this.isSaving = false;
    });
    return this.modalRef;
  }

  printDocument(documentAdministratif: IDocumentAdministratif): void {
    this.isSaving = false;
  }

  deleteDocument(documentAdministratif: IDocumentAdministratif): void {
    this.isSaving = false;
    const modalRef = this.modalService.open(DocumentAdministratifDeleteDialogComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.documentAdministratif = documentAdministratif;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadPageD();
      }
    });
  }

  trackId(index: number, item: IDocumentAdministratif): number {
    return item.id!;
  }

  openFile(nom: string | undefined, base64String: string | null | undefined, contentType: string | null | undefined): void {
    if (base64String !== undefined && base64String !== null) {
      return this.dataUtils.openFile(base64String, contentType);
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IConvention>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      (res: HttpResponse<IConvention>) => this.onSaveSuccess(res.body),
      (res: any) => this.onSaveError(res.error.errorKey !== undefined ? res.error.errorKey : null)
      //() => this.onSaveError()
    );
  }

  protected onSaveSuccess(ad: IConvention | null): void {
    /* this.afficheMessage('Enregistrement effectué avec succès.', 'success');
    if (ad !== null) {
      this.convention = ad;
      this.updateForm(ad);
    } */

    Swal.fire('Succès', 'Enregistrement effectuée avec succès', 'success').then(() => {
      this.previousState();
    });

    //this.previousState();
  }

  protected onSuccessPresta(data: IPaquetSoinUnitePrestation[] | null, headers: HttpHeaders, page: number): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.unitePrestationPrestations = data ?? [];
    const idPrestas = [];

    for (const unitePrestationPrestations of this.unitePrestationPrestations) {
      if (unitePrestationPrestations?.prestation?.id) {
        idPrestas?.push(unitePrestationPrestations?.prestation.id);
      }
    }

    this.ngbPaginationPage = this.page;
  }

  protected onSuccess(data: IPaquetSoinUnitePrestation[] | null, headers: HttpHeaders, page: number): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.paquetSoinUnitePrestations = data ?? [];
    const idUnites = [];

    for (const paquetSoinUnitePrestation of this.paquetSoinUnitePrestations) {
      if (paquetSoinUnitePrestation?.uniteId) {
        idUnites?.push(paquetSoinUnitePrestation?.uniteId);
      }
    }
    const criteres: ICritereRechercheUnitePrestation = {
      unitePrestationIds: idUnites,
    };
    this.conventionService.infosUnites(criteres).subscribe((res: HttpResponse<IUnitePrestation[]>) => {
      if (res.body !== null) {
        if (res.body !== undefined && res.body !== null && this.paquetSoinUnitePrestations) {
          for (const paquetSoinUnitePrestation of this.paquetSoinUnitePrestations) {
            for (const servOffert of res.body) {
              if (servOffert.id === paquetSoinUnitePrestation?.uniteId) {
                paquetSoinUnitePrestation.code = servOffert.code;
                paquetSoinUnitePrestation.libelleUnite = servOffert.unite;
              }
            }
          }
        }
      }
    });

    this.ngbPaginationPage = this.page;
  }

  protected onSaveError(msgErreur: string): void {
    this.isSaving = false;
    if (msgErreur !== null) {
      Swal.fire('Erreur', msgErreur, 'error');
    } else {
      Swal.fire('Erreur', 'Echec ajout convention', 'error');
    }

    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(convention: IConvention): void {
    this.editForm.patchValue({
      id: convention.id,
      // dateInsert: convention.dateInsert,
      dateEnregistrement: convention.dateEnregistrement,
      userInsertId: convention.userInsertId,
      caution: convention.caution,
      etat: convention.etat,
      denomination: convention.denomination,
      structurePrestataireId: convention.structurePrestataireId,
      structureAssureurId: convention.structureAssureurId,
      dateDebutPeriode: convention.dateDebutPeriode,
      dateFinPeriode: convention.dateFinPeriode,
    });
    this.infosConvention.infosConventionPaquetBen?.forEach(paq => {
      paq.isChecked = false;
    });
  }

  protected createFromForm(): IConvention {
    return {
      ...new Convention(),
      id: this.editForm.get(['id'])!.value,
      //  dateInsert: this.editForm.get(['dateInsert'])!.value,
      dateEnregistrement: this.editForm.get(['dateEnregistrement'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      caution: this.editForm.get(['caution'])!.value,
      etat: this.editForm.get(['etat'])!.value,
      denomination: this.editForm.get(['denomination'])!.value,
      structurePrestataireId: this.editForm.get(['structurePrestataireId'])!.value,
      structureAssureurId: this.editForm.get(['structureAssureurId'])!.value,
      dateDebutPeriode: this.editForm.get(['dateDebutPeriode'])!.value,
      dateFinPeriode: this.editForm.get(['dateFinPeriode'])!.value,
    };
  }

  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  protected handleNavigationF(): void {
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
        this.loadPageF(pageNumber, true);
        this.loadPageD(pageNumber, true);
      }
    });
  }

  protected handleNavigationA(): void {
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
        this.loadPageA(pageNumber, true);
        this.loadPageD(pageNumber, true);
      }
    });
  }

  protected onSuccessf(data: IInfosConventionForfait[] | null, headers: HttpHeaders, page: number): void {
    this.totalItemsF = Number(headers.get('X-Total-Count'));
    this.page = page;
    // this.infosTypeBeneficiaire = new InfosTypeBeneficiaire();

    this.infosConvention.infosConventionForfait = data ?? [];

    if (
      this.infosConvention.forfaitsChoisis?.length !== undefined &&
      this.infosConvention.forfaitsChoisis?.length !== null &&
      this.infosConvention.forfaitsChoisis?.length !== 0
    ) {
      for (const forfait of this.infosConvention.infosConventionForfait) {
        for (const forfaitChoisi of this.infosConvention.forfaitsChoisis) {
          if (forfait.id === forfaitChoisi.forfaitId) {
            forfait.isChecked = true;
          }
        }
      }
    }

    this.ngbPaginationPage = this.page;
  }

  protected onSuccessA(data: IInfosConventionPaquetBen[] | null, headers: HttpHeaders, page: number): void {
    this.totalItemsA = Number(headers.get('X-Total-Count'));
    this.page = page;
    // this.infosTypeBeneficiaire = new InfosTypeBeneficiaire();

    this.infosConvention.infosConventionPaquetBen = data ?? [];

    //console.log('   this.infosConvention.infosConventionPaquetBen ', this.infosConvention.infosConventionPaquetBen);

    if (
      this.infosConvention.paquetBensChoisis?.length !== undefined &&
      this.infosConvention.paquetBensChoisis?.length !== null &&
      this.infosConvention.paquetBensChoisis?.length !== 0
    ) {
      for (const paquetBen of this.infosConvention.infosConventionPaquetBen) {
        for (const paquetBensChoisi of this.infosConvention.paquetBensChoisis) {
          if (paquetBen.id === paquetBensChoisi.idPs) {
            paquetBen.isChecked = true;
          }
        }
      }
    }

    this.ngbPaginationPage = this.page;
  }

  protected onSuccessad(data: IDocumentAdministratif[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItemsD = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.documentsAdministratif = data ?? [];
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }

  protected onErrorLoad(errorMessage: string): void {
    this.afficheMessage(errorMessage, 'danger');
  }
}
