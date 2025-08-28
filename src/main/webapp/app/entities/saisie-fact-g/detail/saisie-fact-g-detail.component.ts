import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import * as dayjs from 'dayjs';
import { LocaliteService } from '../../localite/localite.service';
import { StateStorageService } from '../../../core/auth/state-storage.service';
import { NgbDatepickerConfig, NgbCalendar } from '@ng-bootstrap/ng-bootstrap';
import { HttpResponse } from '@angular/common/http';
import { ILocalite } from 'app/shared/model/localite.model';
import { IMutuelle } from 'app/shared/model/mutuelle.model';

@Component({
  selector: 'jhi-saisie-fact-g-detail',
  templateUrl: './saisie-fact-g-detail.component.html',
})
export class SaisieFactGDetailComponent implements OnInit {
  factureGlobale: IFactureGlobale | null = null;
  isSaving = false;
  id_user_connect?: number;
  id_structure_connect?: number;
  v_annee_DEB: number;
  v_annee_FIN: number;
  v_mois_FIN: number;
  v_jour_FIN: number;
  v_today: any;
  regions!: ILocalite[] | null;
  departements?: ILocalite[] | null;
  assureur!: IMutuelle;
  dateDebut?: dayjs.Dayjs | null;
  dateFin?: dayjs.Dayjs | null;
  private CODE_REGION = 'RG';
  private CODE_DEPARTEMENT = 'DP';

  constructor(
    // protected factureGlobaleService: SaisieFactGService,
    protected localiteService: LocaliteService,
    protected activatedRoute: ActivatedRoute,
    protected stateStorageService: StateStorageService,
    // protected mutuelleService: MutuelleService,
    // protected prestataireService: PrestataireSoinService,
    // protected typeBeneficiaireService: TypeBeneficiaireService,
    // protected typeStructureService: TypeStructureService,
    config: NgbDatepickerConfig,
    calendar: NgbCalendar
  ) {
    this.v_annee_DEB = calendar.getToday().year - 15;
    this.v_annee_FIN = calendar.getToday().year;
    this.v_mois_FIN = calendar.getToday().month;
    this.v_jour_FIN = calendar.getToday().day;
    this.v_today = calendar.getToday();

    // customize default values of datepickers used by this component tree
    config.minDate = { year: this.v_annee_DEB, month: 1, day: 1 };
    config.maxDate = { year: this.v_annee_FIN, month: this.v_mois_FIN, day: this.v_jour_FIN };

    this.activatedRoute.data.subscribe(({ factureGlobale }) => {
      this.factureGlobale = factureGlobale;
      console.log(' this.factureGlobale', this.factureGlobale);
      this.dateDebut = this.factureGlobale?.dateDebut;
      this.dateFin = this.factureGlobale?.dateFin;
    });
  }

  ngOnInit(): void {
    this.isSaving = false;
    this.id_user_connect = this.stateStorageService.getUserInfos().id; // ID User à afficher
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure à afficher
    this.getRegions();
    this.getDepartements();
  }

  previousState(): void {
    window.history.back();
  }

  getRegions(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe((res: HttpResponse<ILocalite[]>) => {
      this.regions = res.body;
    });
  }

  getDepartements(): void {
    this.localiteService.findLocalitesByType(this.CODE_DEPARTEMENT).subscribe((res: HttpResponse<ILocalite[]>) => {
      this.departements = res.body;
    });
  }
}
