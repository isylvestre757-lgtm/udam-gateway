import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { Subject, Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { AssureurService } from '../service/assureur.service';
import { AssureurDeleteUserDialogComponent } from './assureur-delete-user-dialog.component';
import { IStructure } from 'app/shared/model/structure.model';
import { IUserTab } from 'app/shared/model/userTab.model';

@Component({
  selector: 'jhi-assureur-listuser',
  templateUrl: './assureur-listuser.component.html',
  styleUrls: ['./assureur-listuser.component.scss'],
})
export class AssureurListuserComponent implements OnInit {
  structure?: IStructure;
  isSaving?: boolean;
  currentAccount: any;
  personnes?: IUserTab[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  totalItems: any;
  itemsPerPage: any;
  predicate!: string;
  ascending!: boolean;
  previousPage: any;
  reverse: any;
  id_structure_connect?: number;

  successMessage = '';
  typeMessage?: string;
  modalRef?: NgbModalRef;
  _success = new Subject<string>();

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    protected assureurService: AssureurService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    private stateStorageService: StateStorageService,
    protected modalService: NgbModal
  ) {}

  loadAll(): void {
    if (this.structure?.id) {
      this.assureurService.getListUsersByStructure(this.structure.id).subscribe(
        (res: HttpResponse<IUserTab[]>) => {
          if (res.body) {
            this.personnes = res.body;
            console.log(' !!!!!!!!!!!!!!!!!!!!!!!!!!!! ', this.personnes);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }

  clear(): void {
    this.router.navigate([
      '/assureur',
      this.structure,
      'listUsers',
      {
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    ]);
    this.loadAll();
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

  ngOnInit(): void {
    this.initMessage();
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher
    this.isSaving = false;
    this.activatedRoute.data.subscribe(({ structure }) => {
      this.structure = structure;
    });
    this.loadAll();
  }

  trackId(index: number, item: IUserTab): number | null {
    if (item.idUser) {
      item.actif;
      return item.idUser;
    } else {
      return null;
    }
  }

  previousState(): void {
    window.history.back();
  }

  deletePersonne(personne: any): void {
    this.modalRef = this.modalService.open(AssureurDeleteUserDialogComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    this.modalRef.componentInstance.personne = personne;
    this.modalRef.result.then(
      result => {
        this.router.navigate([{ outlets: { popup: null } }]);
        this.modalRef = undefined;
      },
      reason => {
        this.router.navigate([{ outlets: { popup: null } }]);
        this.modalRef = undefined;
      }
    );
  }

  protected onError(errorMessage: string): void {
    this.afficheMessage(errorMessage, 'error');
  }

  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }
}
