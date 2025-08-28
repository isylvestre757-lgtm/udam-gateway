import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FactureGlobale, IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { NgbDatepickerConfig, NgbDateParserFormatter, NgbCalendar } from '@ng-bootstrap/ng-bootstrap';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { EtatFactureGlobale } from 'app/shared/enumeration/etat-facture-globale.enum';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { CATEGORIE_PRESTATAIRE } from 'app/app.constants';
import { SaisieFactGService } from '../service/saisie-fact-g.service';
import { LocaliteService } from 'app/entities/localite';
import { StateStorageService } from '../../../core/auth/state-storage.service';
import { MutuelleService } from '../../mutuelle/service/mutuelle.service';
import { TypeBeneficiaireService } from '../../type-beneficiaire/service/type-beneficiaire.service';
import { TypeStructureService } from '../../type-structure/type-structure.service';
import * as dayjs from 'dayjs';
import { ILocalite } from 'app/shared/model/localite.model';
import { PrestataireService } from '../../prestataire/prestataire.service';
import Swal from 'sweetalert2';
import { IFactureImport } from 'app/shared/model/facture-import-model';
import * as XLSX from 'xlsx';
import { DatePipe } from '@angular/common';
import { EtatRegistreAchat, IRegistreAchat } from 'app/entities/registre-achat/model/registre-achat.model';
import { RegistreAchatService } from 'app/entities/registre-achat';
import { ICategorieDepense } from 'app/shared/model/categorie-depense.model';
import { CategorieDepenseService } from 'app/entities/registre-achat/categorie-depense.service';

@Component({
  selector: 'jhi-saisie-fact-g-update',
  templateUrl: './saisie-fact-g-update.component.html',
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class SaisieFactGUpdateComponent implements OnInit {
  factureGlobale!: IFactureGlobale;
  isSaving: boolean;
  insertDateDp: any;
  updateDateDp: any;
  dateEmissionDp: any;
  dateReceptionDp: any;
  dateDebutDp: any;
  dateFinDp: any;
  id_user_connect?: number;
  id_structure_connect?: number;
  v_annee_DEB: number;
  v_annee_FIN: number;
  v_mois_FIN: number;
  v_jour_FIN: number;
  v_today: any;

  fullname_user_connect?: string;
  // v_typeStructure: number;
  structures?: IStructure[];
  // structuresTypestructure: IStructure[];
  typeStructuresPrestataire: ITypeStructure[] | null;
  typeStructure?: ITypeStructure;
  typeStructureId?: number;

  v_region?: ILocalite | null;
  v_departement?: ILocalite | null;
  regions: ILocalite[] | null;
  departement?: ILocalite;
  departements: ILocalite[] | null;
  assureur!: IMutuelle | null;
  prestataire?: IPrestataire;
  registreAchat!: IRegistreAchat;

  prestataires?: IPrestataire[] | null;
  typePrestataires?: ITypePrestataire[];
  prestataires_initial?: IPrestataire[] | null;
  v_typeBeneficiaire?: ITypeBeneficiaire;
  typeBeneficiaires?: ITypeBeneficiaire[] | null;

  dateDebut?: dayjs.Dayjs | null;
  dateFin?: dayjs.Dayjs | null;

  msgErreur?: string;
  message?: string = '';
  listErreur?: string[];

  file?: File;
  jsonData?: any;
  fact?: IFactureGlobale;

  private CODE_REGION = 'RG';
  private CODE_DEPARTEMENT = 'DP';

  constructor(
    protected factureGlobaleService: SaisieFactGService,
    protected localiteService: LocaliteService,
    protected activatedRoute: ActivatedRoute,
    protected stateStorageService: StateStorageService,
    // protected jhiAlertService: JhiAlertService,
    protected mutuelleService: MutuelleService,
    protected prestataireService: PrestataireService,
    protected typeBeneficiaireService: TypeBeneficiaireService,
    protected typeStructureService: TypeStructureService,
    config: NgbDatepickerConfig,
    calendar: NgbCalendar,
    private datePipe: DatePipe,
    private registreAchatService: RegistreAchatService,
    private categorieDepenseService: CategorieDepenseService
  ) {
    this.v_annee_DEB = calendar.getToday().year - 15;
    this.v_annee_FIN = calendar.getToday().year;
    this.v_mois_FIN = calendar.getToday().month;
    this.v_jour_FIN = calendar.getToday().day;
    this.v_today = calendar.getToday();

    // customize default values of datepickers used by this component tree
    config.minDate = { year: this.v_annee_DEB, month: 1, day: 1 };
    config.maxDate = { year: this.v_annee_FIN, month: this.v_mois_FIN, day: this.v_jour_FIN };

    this.regions = [];
    this.departements = [];
    this.prestataires = [];
    this.typeStructuresPrestataire = [];

    this.isSaving = false;
    this.id_user_connect = this.stateStorageService.getUserInfos().id; // ID User à afficher
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure à afficher
  }

  ngOnInit(): void {
    // this.initMessage();
    this.factureGlobale = new FactureGlobale();
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure à afficher
    this.typeStructureId = this.stateStorageService.getUserInfos().idTypeStructure;
    this.activatedRoute.data.subscribe(({ factureGlobale }) => {
      //  console.log('factureGlobale///////', factureGlobale);

      this.factureGlobale = factureGlobale;
      this.dateDebut = this.factureGlobale.dateDebut;
      this.dateFin = this.factureGlobale.dateFin;
      console.log(' this.dateDebutngoninit', this.dateDebut, ' this.dateFin ngonunit', this.dateFin);
      if (this.id_structure_connect) {
        this.mutuelleService.findByStructure(this.id_structure_connect).subscribe((res: HttpResponse<IMutuelle>) => {
          this.assureur = res.body;
          console.log('  this.assureur', this.assureur);
          if (this.assureur) {
            this.v_region = this.assureur?.structure?.region;
            console.log('   this.v_region ', this.v_region);
            if (this.v_region) {
              this.getDepartementsByRegion(this.v_region?.id);
            }
            if (this.assureur?.structure?.departement !== undefined && this.assureur.structure.departement !== null) {
              this.v_departement = this.assureur?.structure?.departement;
              // console.log('   this.v_departement ', this.v_departement);
            }
          }
        });
      }
      if (this.stateStorageService.getUserInfos().codeRoleMetier !== 'SR') {
        this.localiteService.find(this.stateStorageService.getUserInfos().idRegion!).subscribe(res => {
          if (res.body) {
            this.v_region = res.body;
            if (this.v_region) {
              this.getDepartementsByRegion(this.v_region?.id);
            }
          }
        });
      } else {
        if (this.id_structure_connect) {
          this.mutuelleService.findByStructure(this.id_structure_connect).subscribe((res: HttpResponse<IMutuelle>) => {
            this.assureur = res.body;
            console.log('  this.assureur', this.assureur);
            if (this.assureur) {
              this.v_region = this.assureur?.structure?.region;
              console.log('   this.v_region ', this.v_region);
              if (this.v_region) {
                this.getDepartementsByRegion(this.v_region?.id);
              }
              if (this.assureur?.structure?.departement !== undefined && this.assureur.structure.departement !== null) {
                this.v_departement = this.assureur?.structure?.departement;
                // console.log('   this.v_departement ', this.v_departement);
              }
            }
          });
        }
      }
      // BIG - INFOS TYPESTRUCTURE
      this.typeStructureService.findByCodeCategorie(CATEGORIE_PRESTATAIRE).subscribe((res: HttpResponse<ITypeStructure[]>) => {
        // this.typeStructuresPrestataire = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
        this.typeStructuresPrestataire = res.body;
        console.log('   this.typeStructuresPrestataire', this.typeStructuresPrestataire);
      });

      // BIG - INFOS TYPEBENEFICIAIRE
      if (this.typeStructureId) {
        this.typeBeneficiaireService
          .queryTypeBeneficiaireByTypeStructure(this.typeStructureId)
          .subscribe((res: HttpResponse<ITypeBeneficiaire[]>) => {
            // this.typeBeneficiaires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            this.typeBeneficiaires = res.body;
            console.log('  this.typeBeneficiaires', this.typeStructuresPrestataire);
          });
      }

      // BIG  - NOUVELLE FACTURE GLOBALE
      console.log('this.factureGlobale.id///////', this.factureGlobale.id);

      if (this.factureGlobale.id === undefined) {
        if (this.id_structure_connect) {
          this.mutuelleService.findByStructure(this.id_structure_connect).subscribe((res: HttpResponse<IMutuelle>) => {
            this.assureur = res.body;
            if (this.assureur) {
              this.v_region = this.assureur?.structure?.region;
              if (this.v_region) {
                this.getDepartementsByRegion(this.v_region.id);
              }
              if (this.assureur?.structure?.departement) {
                this.v_departement = this.assureur.structure.departement;
              }
            }
          });
        }
      } else {
        // BIG  - MODIFICATION FACTURE GLOBALE
        this.dateDebut = this.factureGlobale.dateDebut;
        this.dateFin = this.factureGlobale.dateFin;
        console.log(' this.dateDebutngoninit', this.dateDebut, ' this.dateFin ngonunit', this.dateFin);

        console.log('REGIO :::::::::::::::::::::::1:::::::::::::::::::::::::', this.factureGlobale);
        if (this.factureGlobale.prestataireId !== undefined && this.factureGlobale.prestataireId !== null) {
          this.prestataireService.find(this.factureGlobale.prestataireId).subscribe((res: HttpResponse<IPrestataire>) => {
            this.factureGlobale.prestataire = res.body;
            console.log(
              ':::::::::::::::::::::::this.factureGlobale.prestataire::::::::::::::::::::::::: ',
              this.factureGlobale.prestataire
            );

            // if (this.factureGlobale !==null && this.factureGlobale !==undefined) {
            if (this.factureGlobale.prestataire !== null && this.factureGlobale.prestataire !== undefined) {
              if (
                this.factureGlobale?.prestataire?.structure?.type !== undefined &&
                this.factureGlobale.prestataire.structure.type !== null
              ) {
                this.typeStructure = this.factureGlobale.prestataire.structure.type;
              }

              if (this.factureGlobale.prestataire.region !== undefined && this.factureGlobale.prestataire.region !== null) {
                this.v_region = this.factureGlobale.prestataire.region;
                this.getDepartementsByRegion(this.v_region.id);
                // console.log(':::::::::::::::::::::::this.v_region::::::::::::::::::::::::: ', this.v_region);
              }

              if (this.factureGlobale.prestataire.departement !== undefined && this.factureGlobale.prestataire.departement !== null) {
                this.v_departement = this.factureGlobale.prestataire.departement;
                // console.log(':::::::::::::::::::::::this.v_departement::::::::::::::::::::::::: ', this.v_departement);
              }
            }
            // }
          });
        }
      }

      // BIG - NOUVELLE FACTURE GLOBALE
      if (this.factureGlobale.id === undefined) {
        this.factureGlobale.etat = EtatFactureGlobale.SAISIE;
        this.previousMonthForFromDate();
      }
      // BIG - MODIFICATION FACTURE GLOBALE
    });

    this.getRegions();
    // this.getDepartements();
  }
  previousMonthForFromDate(): void {
    // this.dateDebut = dayjs([date.getFullYear(), date.getMonth() - 1]);
    // this.dateFin = moment(this.dateDebut).endOf('month');
    const today = dayjs().startOf('day');
    this.factureGlobale.dateDebut = today;
    this.factureGlobale.dateFin = dayjs(this.factureGlobale.dateDebut).endOf('day');
  }

  updateDateDebut(): void {
    this.dateFin = this.dateDebut?.add(1, 'M');
    console.log('DATE DEBUT   :::: ', this.dateDebut?.format('YYYY/MM/DD'));
    console.log('DATE FIN   :::: ', this.dateFin?.format('YYYY/MM/DD'));
  }

  updateDateFin(): void {
    if (this.dateFin !== undefined) {
      // this.dateDebut=this.factureGlobale?.dateDebut ;
      if (
        this.factureGlobale?.dateDebut !== undefined &&
        this.factureGlobale?.dateDebut !== null &&
        this.factureGlobale?.dateFin !== undefined &&
        this.factureGlobale?.dateFin !== null &&
        this.factureGlobale?.dateDebut > this.factureGlobale?.dateFin
      ) {
        alert('Date Début doit être inférieur Date Fin');
        this.isSaving = false;
      }
    }
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    this.factureGlobale.dateDebut = this.dateDebut;
    this.factureGlobale.dateFin = this.dateFin;

    if (this.factureGlobale?.prestataire?.structure !== undefined) {
      this.factureGlobale.typeStructureId = this.factureGlobale?.prestataire?.structure?.type?.id;
    }
    if (this.factureGlobale?.prestataire?.region !== undefined) {
      this.factureGlobale.regionId = this.factureGlobale.prestataire.region.id;
    }
    if (this.factureGlobale?.prestataire?.departement?.id !== undefined) {
      this.factureGlobale.departementId = this.factureGlobale.prestataire.departement.id;
    }
    if (
      this.stateStorageService.getUserInfos() !== null &&
      this.stateStorageService.getUserInfos() !== undefined &&
      this.stateStorageService.getUserInfos().codeRoleMetier === 'SR'
    ) {
      this.factureGlobale.estGratuit = true;
    } else {
      this.factureGlobale.estGratuit = false;
    }

    // console.log('this.factureGlobale.id', this.factureGlobale.id);

    if (this.factureGlobale.id !== undefined) {
      // UPDATE FACTURE GLOBALE
      if (this.factureGlobale.typeBeneficiaire !== null && this.factureGlobale.typeBeneficiaire !== undefined) {
        this.factureGlobale.typeBeneficiaireId = this.factureGlobale.typeBeneficiaire.id;
      }
      this.factureGlobale.updateUserId = this.id_user_connect;
      this.factureGlobale.prestataireId = this.factureGlobale?.prestataire?.id;
      this.factureGlobale.assureurId = this.assureur?.id;
      this.factureGlobale.assureur = this.assureur;
      if (
        this.factureGlobale?.dateDebut !== undefined &&
        this.factureGlobale?.dateDebut !== null &&
        this.factureGlobale?.dateFin !== undefined &&
        this.factureGlobale?.dateFin !== null &&
        this.factureGlobale.dateDebut > this.factureGlobale?.dateFin
      ) {
        alert('Date Début doit être inférieur Date Fin');
        this.isSaving = false;
      } else if (
        this.factureGlobale?.dateEmission !== undefined &&
        this.factureGlobale?.dateEmission !== null &&
        this.factureGlobale?.dateReception !== undefined &&
        this.factureGlobale?.dateReception !== null &&
        this.factureGlobale.dateEmission > this.factureGlobale.dateReception
      ) {
        alert('Date Emission doit être inférieur Date Réception');
        this.isSaving = false;
      } else {
        this.subscribeToSaveResponse(this.factureGlobaleService.update(this.factureGlobale));
      }
    } else {
      // INSERT FACTURE GLOBALE
      if (this.factureGlobale.typeBeneficiaire !== null && this.factureGlobale.typeBeneficiaire !== undefined) {
        this.factureGlobale.typeBeneficiaireId = this.factureGlobale.typeBeneficiaire.id;
      }
      this.factureGlobale.prestataireId = this.factureGlobale?.prestataire?.id;

      this.factureGlobale.insertUserId = this.id_user_connect;
      this.factureGlobale.assureurId = this.assureur?.id;
      this.factureGlobale.assureur = this.assureur;
      this.factureGlobale.code = this.getGeneratedCode();
      if (
        this.factureGlobale?.dateDebut !== undefined &&
        this.factureGlobale?.dateDebut !== null &&
        this.factureGlobale?.dateFin !== undefined &&
        this.factureGlobale?.dateFin !== null &&
        this.factureGlobale?.dateDebut > this.factureGlobale?.dateFin
      ) {
        alert('Date Début doit être inférieur Date Fin');
        this.isSaving = false;
      } else if (
        this.factureGlobale?.dateEmission !== undefined &&
        this.factureGlobale?.dateEmission !== null &&
        this.factureGlobale?.dateReception !== undefined &&
        this.factureGlobale?.dateReception !== null &&
        this.factureGlobale.dateEmission > this.factureGlobale.dateReception
      ) {
        alert('Date Emission doit être inférieur Date Réception');
        this.isSaving = false;
      } else {
        console.log('+++', this.factureGlobale);
        this.factureGlobale.codeStructure = this.factureGlobale.prestataire?.structure?.code;
        this.factureGlobale.typeStructure = this.typeStructure?.code;

        this.subscribeToSaveResponse(this.factureGlobaleService.create(this.factureGlobale));
      }
    }
  }

  getRegions(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe((res: HttpResponse<ILocalite[]>) => {
      // this.regions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));

      this.regions = res.body;
    });
    // console.log('Dans getRegions ');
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

      this.factureGlobale.prestataire = null;
      this.factureGlobaleService.queryPrestataireByTypeStructure(typeStructureId).subscribe((res: HttpResponse<IPrestataire[]>) => {
        this.prestataires = res.body;
        //   this.prestataires = res.body  .sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
        console.log(this.prestataires);
      });
      // console.log('Dans getPrestataireByTypeStructure ');
    }
  }

  getDepartementsByRegion(idRegion: any): void {
    console.log('idRegion', idRegion);
    if (idRegion !== undefined) {
      this.v_departement = null;
      this.localiteService.findLocalitesByRattachement(idRegion).subscribe((res: HttpResponse<ILocalite[]>) => {
        this.departements = res.body;
        console.log(' this.departements ', this.departements);
        // this.departements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));

        // this.v_departement = null;
        // this.factureGlobale.prestataire = null;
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
    console.log(idRegion);

    if (typeStructrureId !== undefined && idRegion !== undefined && typeStructrureId !== null && idRegion !== null) {
      this.factureGlobaleService
        .queryPrestataireRegionAndTypeStructure(typeStructrureId, idRegion)
        .subscribe((res: HttpResponse<IPrestataire[]>) => {
          this.prestataires = res.body;
          // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));

          this.prestataires_initial = this.prestataires;
          // BIG - SI DEPARTEMENT CHOISI -> FILTRER
          // console.log('this.v_departement.id ', this.v_departement.id);
          if (this.v_departement?.id !== undefined && this.v_departement.id !== null) {
            // this.getPrestataireByDepartement(this.v_departement.id);
          }
        });
    }
    // console.log('Dans getPrestataireByTypeStructureAndRegion ');
  }

  getPrestataireByRegion(idRegion: number): void {
    console.log(idRegion);

    if (idRegion !== undefined && idRegion !== null) {
      // this.factureGlobaleService.queryPrestataireByRegion(idRegion).subscribe((res: HttpResponse<IPrestataire[]>) => {
      //     this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
      // });
    }
    // console.log('Dans getPrestataireByRegion ');
  }

  get_header_row(sheet: any): any[] {
    //console.log('sheet', sheet);
    const headers = [];
    const range = XLSX.utils.decode_range(sheet['!ref']);
    const R = range.s.r;
    let C = 0;
    for (C = range.s.c; C <= range.e.c; ++C) {
      const cell = sheet[XLSX.utils.encode_cell({ c: C, r: R })];
      let hdr = `UNKNOWN ${C}`;
      if (cell !== null && cell !== undefined && !this.isNull(cell.t)) {
        hdr = (<any>XLSX.utils).format_cell(cell);
      }
      headers.push(hdr);
    }
    return headers;
  }

  getFirstRow(sheet: any): any[] {
    //console.log('sheet', sheet);
    const headers = [];
    const range = XLSX.utils.decode_range(sheet['!ref']);
    const R = range.s.r;
    let C = 0;
    for (C = range.s.c; C <= range.e.c; ++C) {
      const cell = sheet[XLSX.utils.encode_cell({ c: C, r: 1 })];
      let hdr = `UNKNOWN ${C}`;
      if (cell !== null && cell !== undefined && !this.isNull(cell.t)) {
        hdr = (<any>XLSX.utils).format_cell(cell);
      }
      headers.push(hdr);
    }
    return headers;
  }

  isNull(x: any): boolean {
    return x === null || x === undefined;
  }

  convertFiLeToList(file: File): void {
    const fileReader = new FileReader();
    fileReader.onload = (event: any) => {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      this.jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });
      const h: any[] = this.get_header_row(sheet);

      if (h.length === 13 && h[0] === 'STRUCTURE ' && h[12] === 'OBSERVATIONS') {
        const datas: Array<IFactureImport> = XLSX.utils.sheet_to_json(sheet, {
          raw: false,
          dateNF: 'DD/MM/YYYY',
        });
        let ligneImportee: IFactureImport | null;

        if (datas.length > 0) {
          if (datas.length === 1) {
            const d: any[] = this.getFirstRow(sheet);

            ligneImportee = {
              prestataire: d[0],
              dateReception: d[1],
              typeBeneficiaire: d[2],
              numeroFacture: d[3],
              dateDebut: d[4],
              dateFin: d[5],
              montant: d[6],
              nbPatient: d[7],
              nbCasFacture: d[8],
              montantCertifié: d[9],
              montantPaye: d[10],
              datePaiement: d[11],
              observation: d[12],
              assureurId: this.stateStorageService.getUserInfos().idStructure,
            };

            if (this.validationInfosExelben(ligneImportee)) {
              // let factureGlobale = new FactureGlobale();
              if (
                this.stateStorageService.getUserInfos() !== null &&
                this.stateStorageService.getUserInfos() !== undefined &&
                this.stateStorageService.getUserInfos().codeRoleMetier === 'SR'
              ) {
                ligneImportee.estGratuit = true;
              } else {
                ligneImportee.estGratuit = false;
              }
              ligneImportee.structurId = this.id_structure_connect;

              console.log(ligneImportee);

              //this.subscribeToSaveResponse(this.factureGlobaleService.createWithImport(ligneImportee));
              Swal.fire('waring', "En cours d'implementation!", 'warning').then(() => {
                this.previousState();
              });
            } else {
              let htmlBody = '';

              this.listErreur!.forEach(element => {
                htmlBody = [htmlBody, "<li class='list-group-item' style='font-size: 10px'>", element, '</li>'].join('');
              });

              Swal.fire({
                icon: 'error',

                html: `
                <span style="color: red; font-size: 16px">Le fichier importé comporte des erreurs</span> </br>
                </br>

                      <ul class="list-group" style= "text-align : left">
                       ${htmlBody}
                      </ul>
                      </br>

                      <hr>
               `,
              });
            }
          } else {
            Swal.fire('Erreurs', "Vous avez la possibilité d'importer qu'une seul facture ", 'error');
          }
        } else {
          Swal.fire('Erreurs', 'Le fichier fournis est vide', 'error');
        }
      } else {
        Swal.fire('Warning', "Le fichier importé n'est pas conforme au fichier d'importation", 'warning');
      }
    };

    fileReader.readAsArrayBuffer(file);
  }

  isValidDate(date: string | undefined | null): boolean {
    if (date?.length !== 10) {
      date = ['0', date].join('');
    }

    if (date !== undefined && date !== null && date?.split('/').length === 3) {
      const [day, month, year] = date.split('/').map(Number);

      // Vérifier si la date est valide en utilisant dayjs
      if (dayjs(date, 'DD/MM/YYYY', true).isValid()) {
        // Vérifier les cas de dates invalides spécifiques
        if (month < 1 || month > 12) {
          return false; // Mois invalide
        }

        const daysInMonth = new Date(year, month, 0).getDate();
        if (day < 1 || day > daysInMonth) {
          return false; // Jour invalide pour le mois donné
        }

        return true; // Date valide
      }
    }

    return false; // Format de date incorrect ou date invalide
  }

  formatDate(dateString: string): string {
    const parts = dateString.split('/');
    // Attention: new Date(year, month, day), le mois est 0-indexé donc -1
    const date = new Date(+parts[2], +parts[1] - 1, +parts[0]);
    return this.datePipe.transform(date, 'yyyy-MM-dd') ?? '';
  }

  validationInfosExelben(facture: IFactureImport): boolean {
    this.msgErreur = '';
    this.listErreur = [];

    if (facture.dateDebut === null || facture.dateDebut === undefined) {
      this.msgErreur = ["La date de debut n'est pas renseigné"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (facture.dateFin === null || facture.dateFin === undefined) {
      this.msgErreur = ["La date de fin n'est pas renseigné"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (facture.prestataire === null || facture.prestataire === undefined) {
      this.msgErreur = ["Le prestataire n'est pas renseigné"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (facture.datePaiement === null || facture.datePaiement === undefined) {
      this.msgErreur = ["La date de paiement n'est pas renseigné"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (facture.dateReception === null || facture.dateReception === undefined) {
      this.msgErreur = ["La date de reception n'est pas renseigné"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (facture.montant === null || facture.montant === undefined || facture.montant.toString().charAt(0) === '0') {
      this.msgErreur = ["Le montant n'est pas renseigné"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (facture.montantCertifié === null || facture.montantCertifié === undefined || facture.montantCertifié.charAt(0) === '0') {
      this.msgErreur = ["Le montant certifié n'est pas renseigné"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (facture.montantPaye === null || facture.montantPaye === undefined || facture.montantPaye.toString().charAt(0) === '0') {
      this.msgErreur = ["Le montant payé n'est pas renseigné"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (facture.nbCasFacture === null || facture.nbCasFacture === undefined || facture.nbCasFacture.toString().charAt(0) === '0') {
      this.msgErreur = ["Le nombre de cas de facture n'est pas renseigné"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (facture.nbPatient === null || facture.nbPatient === undefined || facture.nbPatient.toString().charAt(0) === '0') {
      this.msgErreur = ["Le nombre de patient n'est pas renseigné"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (facture.numeroFacture === null || facture.numeroFacture === undefined) {
      this.msgErreur = ["Le numéro de facture n'est pas renseigné"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (!this.isValidDate(facture.datePaiement as string)) {
      // console.log('beneficiaire.dateNaissance?.toString()', beneficiaire.dateNaissance?.toString());
      // this.msgErreur = `Le format de la colonne date de naissance de la ligne  doit être AAAA-MM-DD Ex : 2021-07-31.`;
      this.msgErreur = ['Le format de la colonne date de paiement doit être DD/MM/AAAA Ex : 01/07/2024.'].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }
    if (!this.isValidDate(facture.dateReception as string)) {
      // console.log('beneficiaire.dateNaissance?.toString()', beneficiaire.dateNaissance?.toString());
      // this.msgErreur = `Le format de la colonne date de naissance de la ligne  doit être AAAA-MM-DD Ex : 2021-07-31.`;
      this.msgErreur = ['Le format de la colonne date de reception doit être DD/MM/AAAA Ex : 01/07/2024.'].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }
    /* 
    if (!this.isValidDate(facture.periodeFact as string)) {
      // console.log('beneficiaire.dateNaissance?.toString()', beneficiaire.dateNaissance?.toString());
      // this.msgErreur = `Le format de la colonne date de naissance de la ligne  doit être AAAA-MM-DD Ex : 2021-07-31.`;
      this.msgErreur = ['Le format de la colonne date de periode facturee doit être DD/MM/AAAA Ex : 01/07/2024.'].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }
 */
    if (
      facture.datePaiement !== undefined &&
      facture.datePaiement !== null &&
      facture.dateReception !== undefined &&
      facture.dateReception !== null &&
      facture.datePaiement > this.factureGlobale.dateReception
    ) {
      this.msgErreur = ["La date d'emission doit être inferieur à la date de reception"].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    if (
      facture.dateDebut !== undefined &&
      facture.dateDebut !== null &&
      facture.dateFin !== undefined &&
      facture.dateFin !== null &&
      facture.dateDebut > this.factureGlobale?.dateFin
    ) {
      this.msgErreur = ['La date de debut  doit être inferieur à la date de fin'].join('');
      //console.log('messagelist11111Err', this.listErreur);
      this.listErreur?.push(this.msgErreur);
    }

    //console.log(this.formatDate(facture.dateReception as string));

    this.recapMessage();

    if (this.msgErreur !== '') {
      return false;
    }

    return true;
  }

  recapMessage(): string {
    this.message = '';
    for (let i = 0; i < this.listErreur!.length; i++) {
      this.message = `${this.message + this.listErreur![i]} \n\n`;
    }
    return this.message;
  }

  importData(): void {
    if (this.file === undefined || this.file === null || this.file.size === 0) {
      Swal.fire('Erreurs', 'Veuillez charger un fichier comportant des données', 'error');
    } else {
      this.convertFiLeToList(this.file);
    }
  }

  saveFactImporter(facture: IFactureImport): void {
    this.isSaving = true;

    // INSERT FACTURE GLOBALE
    this.factureGlobaleService.createWithImport(facture).subscribe(
      res => {
        if (res.body) {
          this.fact = res.body;
        }
      },
      err => {
        Swal.fire('Erreurs', 'Les données fde cette factures sont erronées', 'error');
      }
    );
  }

  chargementFichier(event: any): void {
    this.file = event.target.files[0];

    //console.log(this.file);
  }

  protected getGeneratedCode(): any {
    //  return 'FG-' + moment().format('YYYYMMDD') + 'E' + this.factureGlobale.numero;
    return this.factureGlobale.numero;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IFactureGlobale>>): void {
    result.subscribe(
      (res: HttpResponse<IFactureGlobale>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }
}
