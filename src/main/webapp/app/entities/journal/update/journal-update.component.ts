import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { debounceTime, filter, map } from 'rxjs/operators';
import { CompteService } from 'app/entities/compte';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ICompte } from 'app/shared/model/compte.model';
import { TypeJournalService } from 'app/entities/type-journal';
import { IJournal } from 'app/entities/journal/model/journal.model';
import { ITypeJournal } from 'app/entities/type-journal/model/type-journal.model';
import { JournalService } from 'app/entities/journal/service/journal.service';

@Component({
  selector: 'jhi-journal-update',
  templateUrl: './journal-update.component.html',
})
export class JournalUpdateComponent implements OnInit {
  journal!: IJournal;
  isSaving?: boolean;

  comptes?: ICompte[];

  typejournals?: ITypeJournal[];

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    private stateStorageService: StateStorageService,
    protected journalService: JournalService,
    protected compteService: CompteService,
    protected typeJournalService: TypeJournalService,
    protected activatedRoute: ActivatedRoute
  ) {}

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(15000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }
  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  ngOnInit(): void {
    this.initMessage();
    this.isSaving = false;
    this.activatedRoute.data.subscribe(({ journal }) => {
      this.journal = journal;
    });
    /* this.compteService.queryCompteIfFeuilleByTypeStructure(this.stateStorageService.getUserInfos().idTypeStructure!).subscribe(
       (res: HttpResponse<ICompte[]>) => {
         if (res.body) {
           this.comptes = res.body;
         }
       },
       (res: HttpErrorResponse) => this.onError(res.message)
     );*/
    this.typeJournalService.query().subscribe(
      (res: HttpResponse<ITypeJournal[]>) => {
        if (res.body) {
          this.typejournals = res.body;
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
    if (this.journal.id !== undefined) {
      this.subscribeToSaveResponse(this.journalService.update(this.journal));
    } else {
      this.journal.structureId = this.stateStorageService.getUserInfos().idStructure;
      this.subscribeToSaveResponse(this.journalService.create(this.journal));
    }
  }

  trackCompteById(index: number, item: ICompte): any {
    return item.id;
  }

  trackTypeJournalById(index: number, item: ITypeJournal): any {
    return item.id;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IJournal>>): void {
    result.subscribe(
      (res: HttpResponse<IJournal>) => this.onSaveSuccess(),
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
    this.afficheMessage(errorMessage, 'danger');
  }
}
