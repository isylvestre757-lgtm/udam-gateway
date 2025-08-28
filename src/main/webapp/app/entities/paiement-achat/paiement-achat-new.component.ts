import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaiementAchatService } from './paiement-achat.service';
import { RegistreAchatService } from 'app/entities/registre-achat';
import { DatePipe } from '@angular/common';
import { NgbModalRef, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PaiementAchatDetailComponent } from './paiement-achat-detail.component';
import { IPaiementAchat, PaiementAchat } from './model/paiement-achat.model';
import { IRegistreAchat } from '../registre-achat/model/registre-achat.model';

@Component({
  selector: 'jhi-paiement-achat-new',
  templateUrl: './paiement-achat-new.component.html',
  styleUrls: ['./paiement-achat.scss'],
})
export class PaiementAchatNewComponent implements OnInit {
  paiementAchat!: IPaiementAchat;
  registreAchat?: IRegistreAchat;
  isSaving?: boolean;

  registreachats?: IRegistreAchat[];
  datePaiement?: string;
  registreachatChoisis?: IRegistreAchat[];
  paiementachats?: IPaiementAchat[];
  dateHeureInsert?: string;

  ngbModalRef?: NgbModalRef;

  constructor(
    protected paiementAchatService: PaiementAchatService,
    protected registreAchatService: RegistreAchatService,
    protected activatedRoute: ActivatedRoute,
    public datePipe: DatePipe,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.paiementAchat = new PaiementAchat();
    this.DateHeureInsert();
    this.activatedRoute.data.subscribe(({ registreAchat }) => {
      if (registreAchat && this.paiementAchat) {
        this.registreAchat = registreAchat;
        // this.paiementAchat.datePaiement = ZonedDateTime.now(ZoneOffset.UTC);
        console.log('this.registreAchat ******************************************* ::', this.registreAchat);

        this.paiementAchat.registreAchat = this.registreAchat;
      }
    });

    this.registreAchatService.query().subscribe(
      (res: HttpResponse<IRegistreAchat[]>) => {
        if (res.body) {
          this.registreachats = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
    if (this.registreAchat?.id) {
      this.registreAchatService.query(this.registreAchat.id).subscribe(
        (res: HttpResponse<IRegistreAchat[]>) => {
          if (res.body) {
            this.registreachatChoisis = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
      this.paiementAchatService.findPaieAchByRegAch(this.registreAchat.id).subscribe(
        (res: HttpResponse<IPaiementAchat[]>) => {
          if (res.body) {
            this.paiementachats = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    // this.paiementAchat.datePaiement = this.datePaiement != null ? moment(this.datePaiement, DATE_TIME_FORMAT) : null;
    if (this.paiementAchat.id !== undefined) {
      this.subscribeToSaveResponse(this.paiementAchatService.update(this.paiementAchat));
    } else {
      this.subscribeToSaveResponse(this.paiementAchatService.create(this.paiementAchat));
    }
  }

  DateHeureInsert(): void {
    //  const dateFormat = 'yyyy-MM-dd';
    const fromDate: Date = new Date();

    const dateHeureInsert = this.datePipe.transform(fromDate, 'yyyy-MM-dd');
    if (dateHeureInsert !== null) {
      this.dateHeureInsert = dateHeureInsert;
    }
  }

  openDetail(paiementAchatId: number): void {
    this.ngbModalRef = this.modalService.open(PaiementAchatDetailComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    this.ngbModalRef.componentInstance.paiementAchat = paiementAchatId;
    this.ngbModalRef.result.then();

    this.ngbModalRef;
  }

  openModif(paiementAchat: IPaiementAchat): void {
    this.ngbModalRef = this.modalService.open(PaiementAchatDetailComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    this.ngbModalRef.componentInstance.paiementAchat = paiementAchat;
    this.ngbModalRef.result.then();

    this.ngbModalRef;
  }

  openSupp(paiementAchat: IPaiementAchat): void {
    this.ngbModalRef = this.modalService.open(PaiementAchatDetailComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    this.ngbModalRef.componentInstance.paiementAchat = paiementAchat;
    this.ngbModalRef.result.then(
      result => {
        // this.ngbModalRef = null;
      },
      reason => {
        // this.ngbModalRef = null;
      }
    );

    this.ngbModalRef;
  }

  trackRegistreAchatById(index: number, item: IRegistreAchat): any {
    return item.id;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IPaiementAchat>>): void {
    result
      .subscribe
      // (res: HttpResponse<IPaiementAchat>) => this.onSaveSuccess(),
      // (res: HttpErrorResponse) => this.onSaveError()
      ();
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
