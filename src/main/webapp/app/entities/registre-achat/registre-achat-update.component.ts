import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegistreAchatService } from './registre-achat.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { DatePipe } from '@angular/common';
import { NgbDateParserFormatter } from '@ng-bootstrap/ng-bootstrap';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';

import { CategorieDepenseService } from './categorie-depense.service';
import { EtatRegistreAchat, IRegistreAchat } from './model/registre-achat.model';
import * as dayjs from 'dayjs';
import { ICategorieDepense } from 'app/shared/model/categorie-depense.model';

@Component({
  selector: 'jhi-registre-achat-update',
  templateUrl: './registre-achat-update.component.html',
  styleUrls: ['./paiement.scss'],
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class RegistreAchatUpdateComponent implements OnInit {
  registreAchat!: IRegistreAchat;
  isSaving?: boolean;

  categoriedepenses?: ICategorieDepense[];
  dateEnregistrement?: string;
  dateReception?: string;
  dateEnregistrementDp: any;
  dateReceptionDp: any;
  maxDate!: number;
  minDate!: number;

  id_user_connect?: number;
  id_structure_connect?: number;
  dateHeureInsert?: string;
  fromDate?: string;
  etat?: string;

  constructor(
    // protected jhiAlertService: JhiAlertService,
    protected registreAchatService: RegistreAchatService,
    protected categorieDepenseService: CategorieDepenseService,
    private stateStorageService: StateStorageService,
    private datePipe: DatePipe,
    protected activatedRoute: ActivatedRoute
  ) {
    // this.maxDate = new Date().getFullYear()-2;
  }

  ngOnInit(): void {
    this.isSaving = false;
    this.id_user_connect = this.stateStorageService.getUserInfos().id; // ID User connecté
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure du user connecté

    // console.log('DATE ET HEURE INSERT this.dateHeureInsert ******************************************* ::', this.dateHeureInsert);

    this.activatedRoute.data.subscribe(({ registreAchat }) => {
      this.registreAchat = registreAchat;
      if (this.registreAchat) {
        const today = dayjs().startOf('day');
        this.registreAchat.dateEnregistrement = today;
      }
    });

    this.categorieDepenseService.query().subscribe(
      (res: HttpResponse<ICategorieDepense[]>) => {
        if (res.body) {
          this.categoriedepenses = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    //this.registreAchat.dateInsert = this.dateDebut;
    // this.registreAchat.dateEnregistrement = this.dateEnregistrement != null ? moment(this.dateEnregistrement, DATE_TIME_FORMAT) : null;

    if (this.registreAchat.id !== undefined) {
      this.registreAchat.userIdUpdate = this.id_user_connect;
      this.subscribeToSaveResponse(this.registreAchatService.update(this.registreAchat));
    } else {
      this.registreAchat.userIdInsert = this.id_user_connect;
      this.registreAchat.structureAssureurId = this.id_structure_connect;
      this.registreAchat.etat = EtatRegistreAchat.IMPAYE;
      this.registreAchat.montantRestant = this.registreAchat.montant;
      if (
        this.registreAchat?.dateEnregistrement !== undefined &&
        this.registreAchat?.dateEnregistrement !== null &&
        this.registreAchat?.dateReception !== undefined &&
        this.registreAchat?.dateReception !== null &&
        this.registreAchat.dateReception.isBefore(this.registreAchat?.dateEnregistrement)
      ) {
        alert('Date Réception Antérieure à Date Emission');
        this.isSaving = false;
      } else {
        this.subscribeToSaveResponse(this.registreAchatService.create(this.registreAchat));
      }
    }
  }

  trackCategorieDepenseById(index: number, item: ICategorieDepense): any {
    return item.id;
  }

  DateHeureInsert(): void {
    const fromDate: Date = new Date();

    const dateHeureInsert = this.datePipe.transform(fromDate, 'yyyy-MM-dd');
    if (dateHeureInsert !== null) {
      this.dateHeureInsert = dateHeureInsert;
    }
  }

  showStandard(): void {
    this.registreAchatService.show('I am a standard toast');
  }

  showSuccess(): void {
    this.registreAchatService.show('I am a success toast', { classname: 'bg-success text-light', delay: 10000 });
  }

  showDanger(dangerTpl: any): void {
    this.registreAchatService.show(dangerTpl, { classname: 'bg-danger text-light', delay: 15000 });
  }

  ngOnDestroy(): void {
    this.registreAchatService.clear();
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IRegistreAchat>>): void {
    result.subscribe(
      (res: HttpResponse<IRegistreAchat>) => this.onSaveSuccess(),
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

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);
    console.log('errorMessage', errorMessage);
  }
}
