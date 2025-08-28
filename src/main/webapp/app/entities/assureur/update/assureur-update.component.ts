import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbAlert, NgbDateParserFormatter, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { CompteAssureurService } from 'app/entities/compte-assureur/service/compte-assureur.service';
import { LocaliteService } from 'app/entities/localite';
import { TypeLocaliteService } from 'app/entities/type-localite';
import { ITypeLocalite } from 'app/entities/type-localite/model/type-localite.model';
import { TypeStructureService } from 'app/entities/type-structure';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { Observable, Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { CategorieService } from '../service/categorie.service';
import { StructureTypeStructureService } from '../service/structure-type-structure.service';
import { StructureService } from '../service/structure.service';
import { IStructure } from 'app/shared/model/structure.model';
import { ICategorie } from 'app/shared/model/categorie.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { Mutuelle, IMutuelle } from 'app/shared/model/mutuelle.model';

import { IStructureTypeStructure, StructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { MutuelleService } from 'app/entities/mutuelle/service/mutuelle.service';
import { TableValeurService } from 'app/entities/table-valeur/service/table-valeur.service';
import { AssureurService } from 'app/entities/assureur/assureur.service';
import { ILocalite } from 'app/shared/model/localite.model';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { EventWithContent } from 'app/core/util/event-manager.service';
import { AlertError } from 'app/shared/alert/alert-error.model';
import { EventManager } from '@angular/platform-browser';
import { JhiEventManager } from 'ng-jhipster';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'jhi-assureur-update',
  templateUrl: './assureur-update.component.html',
  styleUrls: ['./assureur-update.component.scss'],
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class AssureurUpdateComponent implements OnInit {
  structure?: IStructure;
  isSaving?: boolean;
  v_categorie?: number;

  typeStructureId?: number;
  champInterventionId?: number;
  categories?: ICategorie[];
  categoriesAGerer?: ICategorie[];
  typestructuresCategorie?: ITypeStructure[];
  typestructures?: ITypeStructure[];
  typestructure_obj?: ITypeStructure;
  structureTypeStructure?: IStructureTypeStructure;
  typeStructuresAGerer?: ITypeStructure[];

  allItemsSelected = false;
  regions?: ILocalite[];

  departement?: ILocalite;
  departements?: ILocalite[];
  localitesDept?: ILocalite[];

  //Information mutuelle
  sigle?: string;
  populationCible?: number;
  populationTotale?: number;
  dateAgrement: any;
  numeroAgrement?: string;
  categorieMutuelle?: ITableValeur;
  structureFaitiere?: IStructure;
  typeOrganisation?: ITableValeur;

  categoriesMutuelle?: ITableValeur[];
  typeOrganisations?: ITableValeur[];
  structureFaitieres?: IStructure[];

  mutuelle!: IMutuelle;

  communes?: ILocalite[];
  localitesCommune?: ILocalite[];

  champInterventions?: ITypeLocalite[];
  champInterventionRegion?: ITypeLocalite;

  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  pageSize!: number;
  page = 1;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  masterSelected?: boolean;
  checklistTypeStructures?: any[];
  checkedListTypeStructures?: any[];
  unCheckedListTypeStructures?: any[];

  bStructureAGerer?: boolean;

  successMessage = '';
  typeMessage?: string;
  modalRef?: NgbModalRef;
  _success = new Subject<string>();
  isLoading = false;

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  id_structure_connect?: number;

  hideInfoMutuelle!: boolean;
  codeRegime: any;
  colClass: any;

  editForm = this.fb.group({
    code: [],
    sigle: [],
    libelle: [],
    adresse: [],
    email: [],
    telephone: [],
    fax: [],
    categorie: [],
    type: [],
    categorieMutuelle: [],
    typeOrganisation: [],
    structureFaitiere: [],
    champIntervention: [],
    region: [],
    departement: [],
    commune: [],
    typestructureSelected: [],
    contactEmail: [],
    contactNom: [],
    populationCible: [],
    populationTotale: [],
    dateAgrement: [],
    numeroAgrement: [],
    contactTelephone: [],
    photo: [],
    photoContentType: [],
    signature: [],
    signatureContentType: [],
  });
  private CODE_REGION = 'RG';
  private CODE_DEPARTEMENT = 'DP';
  private CODE_COMMUNE = 'CM';

  constructor(
    protected structureService: StructureService,
    protected typeStructureService: TypeStructureService,
    protected categorieService: CategorieService,
    protected localiteService: LocaliteService,
    protected typeLocaliteService: TypeLocaliteService,
    private stateStorageService: StateStorageService,
    protected activatedRoute: ActivatedRoute,
    protected structureTypeStructureService: StructureTypeStructureService,
    private router: Router,
    protected fb: FormBuilder,
    protected compteAssureurService: CompteAssureurService,
    protected mutuelleService: MutuelleService,
    protected tableValeurService: TableValeurService,
    protected dataUtils: DataUtils,
    protected eventManager: JhiEventManager,
    protected assureurService: AssureurService
  ) {}

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.initMessage();
    this.bStructureAGerer = false;
    this.isSaving = false;
    this.pageSize = 5;
    this.masterSelected = false;
    this.checkedListTypeStructures = [];
    this.unCheckedListTypeStructures = [];
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    this.activatedRoute.data.subscribe(({ structure }) => {
      this.structure = structure;
      console.log('Infos Structure');
      console.log(this.structure);
      this.loadTAG();

      /*this.compteAssureurService.queryCategorie({ structureId: this.id_structure_connect }).subscribe(
        (res2: HttpResponse<ICategorie[]>) => {
          if (res2.body) {
            this.categories = res2.body;
            this.categoriesAGerer = res2.body;
          }
        },
        (res2: HttpErrorResponse) => this.onError(res2.message)
      );*/
    });

    this.categorieService.queryRecherche().subscribe(
      (res: HttpResponse<ICategorie[]>) => {
        if (res.body) {
          this.categories = res.body;
          this.categoriesAGerer = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    this.typeLocaliteService.query().subscribe(
      (res: HttpResponse<ITypeLocalite[]>) => {
        if (res.body) {
          this.champInterventions = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    this.getRegions();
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

  ngOnInit(): void {
    this.colClass = 'col-md-6';
    this.hideInfoMutuelle = false;
    this.codeRegime = this.stateStorageService.getUserInfos().codeTypeStructure;
    console.log('REGIME =', this.codeRegime);
    if (this.codeRegime === 'GSOLDE') {
      this.hideInfoMutuelle = true;
      this.colClass = 'col-md-6';
    }
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher
    this.isSaving = false;
    this.mutuelle = new Mutuelle();
    this.activatedRoute.data.subscribe(({ structure }) => {
      this.structure = structure;
      if (this.structure?.id !== undefined) {
        this.mutuelleService.findByStructure(this.structure.id).subscribe(
          (res: HttpResponse<IMutuelle>) => {
            this.mutuelle = res.body!;
            this.mutuelle.structure = this.structure;
            this.sigle = this.structure?.sigle;
            this.populationCible = this.mutuelle.populationCible;
            this.populationTotale = this.mutuelle.populationTotale;
            this.dateAgrement = this.mutuelle.dateAgrement;
            this.numeroAgrement = this.mutuelle.numeroAgrement;
            this.categorieMutuelle = this.mutuelle.categorie;
            this.structureFaitiere = this.mutuelle.structureFaitiere;
            this.typeOrganisation = this.mutuelle.typeOrganisation;
          },
          (res: HttpErrorResponse) => this.onError('Impossible de retrouver les informations complémentaires de la mutuelle !!')
        );
      }
    });

    this.assureurService.queryTypeStructure({ structureId: this.id_structure_connect }).subscribe(
      (res: HttpResponse<ITypeStructure[]>) => {
        this.typestructures = res.body!;

        if (this.structure?.id !== undefined) {
          this.v_categorie = this.structure?.type?.categorie?.id;
          this.getTypestructuresCategorie(this.structure?.type?.categorie?.id);
          this.gestionSR(this.structure?.type);
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    console.log('STRCUT CONNECTE ::', this.id_structure_connect);
    this.assureurService.queryCategorie({ structureId: this.id_structure_connect }).subscribe(
      (res: HttpResponse<ICategorie[]>) => {
        this.categories = res.body!;
        console.log('CATEGORIE ::', this.categories);
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    this.typeLocaliteService.query().subscribe(
      (res: HttpResponse<ITypeLocalite[]>) => {
        this.champInterventions = res.body!;
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    this.getRegions();
    this.getDepartements();
    this.getCommunes();
    this.getCategorieMutuelle();
    this.getTypeOrganisation();
    this.getStructureFaitieres();

    this.loadPage();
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

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    //this.structure?.userInfos = this.stateStorageService.getUserInfos() ;

    if (this.structure?.id === undefined && this.mutuelle.id === undefined) {
      this.mutuelle = new Mutuelle();
      this.mutuelle.structure = this.structure;
      console.log('  CONNECTE :::::::::::::::::::::::::', this.structure);
    }

    if (this.dateAgrement !== undefined) {
      this.mutuelle.dateAgrement = this.dateAgrement;
    }

    //if (this.sigle !== undefined) this.mutuelle.structure.sigle = this.sigle;

    if (this.populationCible !== undefined) {
      this.mutuelle.populationCible = this.populationCible;
    }

    if (this.populationTotale !== undefined) {
      this.mutuelle.populationTotale = this.populationTotale;
    }

    if (this.numeroAgrement !== undefined) {
      this.mutuelle.numeroAgrement = this.numeroAgrement;
    }

    if (this.categorieMutuelle !== undefined) {
      this.mutuelle.categorie = this.categorieMutuelle;
    }

    if (this.structureFaitiere !== undefined) {
      this.mutuelle.structureFaitiere = this.structureFaitiere;
    }

    if (this.typeOrganisation !== undefined) {
      this.mutuelle.typeOrganisation = this.typeOrganisation;
    }

    if (this.structure?.id !== undefined) {
      //this.subscribeToSaveResponse(this.assureurService.updateStructure(this.structure));
      this.subscribeToUpdateResponse(this.mutuelleService.update(this.mutuelle));
    } else {
      //this.subscribeToSaveResponse(this.assureurService.createStructure(this.structure));
      this.subscribeToSaveResponse(this.mutuelleService.create(this.mutuelle));
    }
    this.previousState();
  }

  refreshState(): void {
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };

    const currentUrl = this.router.url + '?';
    this.router.navigateByUrl(currentUrl).then(() => {
      this.router.navigated = false;
      this.router.navigate([this.router.url]);
    });
  }

  // Création Structure

  trackCategorieById(index: number, item: ICategorie): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  trackTypeStructureById(index: number, item: ITypeStructure): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  loadTypestructuresCategorie(id: number): void {
    this.typestructuresCategorie = [];
    this.typestructuresCategorie = this.typestructures?.filter(typestructure => typestructure?.categorie?.id === id);
  }

  getTypestructuresCategorie(id: number | undefined): void {
    this.bStructureAGerer = false;
    console.log('id à rechercher', id);
    this.typestructuresCategorie = [];
    // if (id === 2) {
    if (id) {
      this.bStructureAGerer = true;
      this.typeStructureService.findByCategorie(id).subscribe(
        (res: HttpResponse<ITypeStructure[]>) => {
          if (res.body) {
            this.typestructuresCategorie = res.body;
            console.log('this.typestructuresCategorie', this.typestructuresCategorie);
            // this.structure!.type = undefined;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }

    if (this.v_categorie !== 5) {
      this.bStructureAGerer = false;
    }
    //}
    /*else {
            this.bStructureAGerer = false;
            if(id){
                this.typeStructureService.findByCategorie(id).subscribe(
                (res: HttpResponse<ITypeStructure[]>) => {
                    if(res.body){
                    this.typestructuresCategorie = res.body;
                    //this.structure!.type = undefined;
                    }
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
            }

        }*/
  }

  gestionSR(type: ITypeStructure | undefined): void {
    console.log('id à rechercher', type);
    if (type && type.code === 'SRMSD') {
      this.hideInfoMutuelle = true;
      this.typeStructureService.getTypeLocalideByLibelle('region').subscribe(
        (res: HttpResponse<ITypeLocalite>) => {
          if (res.body) {
            this.champInterventionRegion = res.body;
            console.log('this.champInterventionRegion', this.champInterventionRegion);
            // this.structure!.type = undefined;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    } else {
      this.hideInfoMutuelle = false;
    }
  }

  getTypestructuresCategorieAGerer(): void {
    this.typeStructureService.queryTypeStructuresAGerer({ structureId: this.structure?.id }).subscribe(
      (res: HttpResponse<ITypeStructure[]>) => {
        if (res.body) {
          this.typeStructuresAGerer = res.body;
        }

        console.log(this.structure?.id);
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  verifTypeStructure(idTypeStructure: number): boolean {
    if (this.typeStructuresAGerer) {
      for (const typeStructure of this.typeStructuresAGerer) {
        if (typeStructure.id === idTypeStructure) {
          return true;
        }
      }
    }
    return false;
  }
  getRegions(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe(
      (res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.regions = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  getDepartementsByRegion(idRegion: number | undefined): void {
    if (idRegion) {
      this.localiteService.findLocalitesByRattachement(idRegion).subscribe(
        (res: HttpResponse<ILocalite[]>) => {
          if (res.body) {
            this.departements = res.body;
            this.structure!.departement = undefined;
            this.communes = [];
            this.structure!.commune = undefined;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }

  getDepartements(): void {
    this.localiteService.findLocalitesByType(this.CODE_DEPARTEMENT).subscribe(
      (res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.departements = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  getCommunes(): void {
    this.localiteService.findLocalitesByType(this.CODE_COMMUNE).subscribe(
      (res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.communes = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  getCommunesByDepartement(idDepartement: number | undefined): void {
    if (idDepartement) {
      this.localiteService.findLocalitesByRattachement(idDepartement).subscribe(
        (res: HttpResponse<ILocalite[]>) => {
          if (res.body) {
            this.communes = res.body;
            this.structure!.commune = undefined;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }

  getCategorieMutuelle(): void {
    this.tableValeurService.findCategorieMutuelle().subscribe(
      (res: HttpResponse<ITableValeur[]>) => {
        this.categoriesMutuelle = res.body!;
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }
  getTypeOrganisation(): void {
    this.tableValeurService.findTypeOrganisation().subscribe(
      (res: HttpResponse<ITableValeur[]>) => {
        this.typeOrganisations = res.body!;
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  getStructureFaitieres(): void {
    this.mutuelleService.findStructureFaitieres().subscribe(
      (res: HttpResponse<IStructure[]>) => {
        this.structureFaitieres = res.body!;
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  trackRegionById(index: number, item: ILocalite): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  trackDepartementById(index: number, item: ILocalite): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  trackCommuneById(index: number, item: ILocalite): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  trackChampInterventionById(index: number, item: ILocalite): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  checkUncheckAll(): void {
    if (this.checklistTypeStructures) {
      for (let i = 0; i < this.checklistTypeStructures.length; i++) {
        this.checklistTypeStructures[i].isSelected = this.masterSelected;
      }
    }

    //  this.getCheckedItemList();
  }
  isAllSelected(): void {
    /*this.masterSelected = this.checklistStructures.every(function(item:any) {
            return item.isSelected == true;
          })*/
    // this.getCheckedItemList();
    console.log('');
  }

  getCheckedItemList(selectedTypeStructure: any): void {
    if (selectedTypeStructure.isSelected) {
      selectedTypeStructure.isSelected = false;
      this.unCheckedListTypeStructures?.push(selectedTypeStructure);
      this.checkedListTypeStructures = this.checkedListTypeStructures?.filter(
        typestructure => typestructure.id !== selectedTypeStructure.id
      );
    } else {
      selectedTypeStructure.isSelected = true;
      this.checkedListTypeStructures?.push(selectedTypeStructure);
    }
  }
  initCheckedItemList(): void {
    if (this.checklistTypeStructures) {
      for (const typeStruct of this.checklistTypeStructures) {
        typeStruct.isSelected = false;
        if (this.typeStructuresAGerer) {
          for (const typeStructAGerer of this.typeStructuresAGerer) {
            if (typeStruct.id === typeStructAGerer.id) {
              typeStruct.isSelected = true;
              console.log('### ', typeStruct.code);
              this.checkedListTypeStructures?.push(typeStruct);
            }
          }
        }
      }
      console.log(' 333333 ', this.checklistTypeStructures);

      // this.checkedListStructures = JSON.stringify(this.checkedListStructures);
    }
  }

  loadTAG(): void {
    this.typeStructureService.query().subscribe(
      (res: HttpResponse<ITypeStructure[]>) => {
        if (res.body) {
          this.typestructures = res.body;
          // this.typestructuresCategorie = [];
          this.checklistTypeStructures = res.body;
        }

        if (this.structure?.id !== undefined) {
          this.typestructuresCategorie = this.typestructures?.filter(
            typestructure => typestructure.categorie!.id === this.structure?.type?.categorie?.id
          );
          this.v_categorie = this.structure?.type?.categorie?.id;
          this.typeStructureId = this.structure?.type?.id;
          this.champInterventionId = this.structure?.champIntervention?.id;
          this.departement = this.structure.departement;
          if (this.structure?.type?.categorie?.id) {
            this.loadTypestructuresCategorie(this.structure?.type?.categorie?.id);
          }

          if (this.structure?.type?.categorie?.id === 2) {
            this.bStructureAGerer = true;
            this.typeStructureService.queryTypeStructuresAGerer({ structureId: this.structure.id }).subscribe(
              (res1: HttpResponse<ITypeStructure[]>) => {
                if (res1.body) {
                  this.typeStructuresAGerer = res1.body;
                }

                console.log(this.structure?.id);
                this.initCheckedItemList();
              },
              (res1: HttpErrorResponse) => this.onError(res1.message)
            );
          } else {
            this.bStructureAGerer = false;
          }
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  protected updateForm(structure: IStructure): void {
    this.editForm.patchValue({
      id: structure.id,
      code: this.editForm.get(['code'])!.value,
      sigle: this.editForm.get(['sigle'])!.value,
      libelle: this.editForm.get(['libelle'])!.value,
      adresse: this.editForm.get(['adresse'])!.value,
      email: this.editForm.get(['email'])!.value,
      telephone: this.editForm.get(['telephone'])!.value,
      fax: this.editForm.get(['fax'])!.value,
      categorie: this.editForm.get(['categorie'])!.value,
      type: this.editForm.get(['type'])!.value,
      categorieMutuelle: this.editForm.get(['categorieMutuelle'])!.value,
      typeOrganisation: this.editForm.get(['typeOrganisation'])!.value,
      structureFaitiere: this.editForm.get(['structureFaitiere'])!.value,
      champIntervention: this.editForm.get(['champIntervention'])!.value,
      region: this.editForm.get(['region'])!.value,
      departement: this.editForm.get(['departement'])!.value,
      commune: this.editForm.get(['commune'])!.value,
      typestructureSelected: this.editForm.get(['typestructureSelected'])!.value,
      contactEmail: this.editForm.get(['contactEmail'])!.value,
      contactNom: this.editForm.get(['contactNom'])!.value,
      populationCible: this.editForm.get(['populationCible'])!.value,
      populationTotale: this.editForm.get(['populationTotale'])!.value,
      dateAgrement: this.editForm.get(['dateAgrement'])!.value,
      numeroAgrement: this.editForm.get(['numeroAgrement'])!.value,
      contactTelephone: this.editForm.get(['contactTelephone'])!.value,
      photo: this.editForm.get(['photo'])!.value,
      photoContentType: this.editForm.get(['photoContentType'])!.value,
      signature: this.editForm.get(['signature'])!.value,
      signatureContentType: this.editForm.get(['signatureContentType'])!.value,
    });
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IStructure>>): void {
    result.subscribe(
      (res: HttpResponse<IStructure>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }
  protected subscribeToUpdateResponse(result: Observable<HttpResponse<IStructure>>): void {
    result.subscribe(
      (res: HttpResponse<IStructure>) => this.onSaveSuccess(),
      (res: any) => this.onUpdateError()
    );
  }
  protected onSaveSuccess(): void {
    this.isSaving = false;
    //this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }
  protected onUpdateError(): void {
    this.isSaving = false;
  }

  // Création StructureTypeStructure
  protected subscribeToSaveStructureTypeStructureResponse(result: Observable<HttpResponse<IStructureTypeStructure>>): void {
    result.subscribe(
      (res: HttpResponse<IStructureTypeStructure>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  // Création StructureTypeStructure
  protected subscribeToSaveStructureResponse(result: Observable<HttpResponse<IStructure>>): void {
    result.subscribe(
      (res: HttpResponse<IStructure>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onUpdateError()
    );
  }

  protected onError(errorMessage: string): void {
    this.afficheMessage(errorMessage, 'error');
  }

  protected onSaveSuccessAndShow(successMessage: string): void {
    this.isSaving = false;
    // this.previousState();
    this.onMessageSuccess(successMessage);
    this.previousState();
  }

  protected onMessageSuccess(succesMessage: string): void {
    this.afficheMessage(succesMessage, 'succes');
  }
}
