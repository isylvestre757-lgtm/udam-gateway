import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Subject, Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { RegistreAchatService } from './registre-achat.service';
import { NgbModalRef, NgbModal, NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { PaiementRegistreAchatViaOperationComponent } from './paiement-registre-achat-via-operation.component';
import { CategorieDepenseService } from './categorie-depense.service';
import { IRegistreAchat } from './model/registre-achat.model';
import { ICategorieDepense } from 'app/shared/model/categorie-depense.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'jhi-registre-achat',
  templateUrl: './registre-achat.component.html',
  styleUrls: ['./paiement.scss'],
})
export class RegistreAchatComponent implements OnInit, OnDestroy {
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  currentAccount: any;
  registreAchats?: IRegistreAchat[] = [];
  categoriedepenses?: ICategorieDepense[];
  categorieDepense?: ICategorieDepense;
  factureCategorieDepense?: IRegistreAchat[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  queryCount: any;
  previousPage: any;
  reverse: any;

  modalRef?: NgbModalRef;

  id_structure_connect?: number;

  numberSearched?: string;

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  isPaid = false;

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    protected registreAchatService: RegistreAchatService,
    protected categorieDepenseService: CategorieDepenseService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    private modalService: NgbModal,
    private stateStorageService: StateStorageService,
    public datePipe: DatePipe
  ) {}

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(15000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }

  clear(): void {
    this.registreAchats = [];
    this.categorieDepense = undefined;
    this.numberSearched = undefined;
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.registreAchatService
      .queryByStructure({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
        structureId: this.stateStorageService.getUserInfos().idStructure,
      })
      .subscribe(
        (res: HttpResponse<IRegistreAchat[]>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  ngOnInit(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    this.initMessage();
    this.categorieDepenseService.query().subscribe(
      (res: HttpResponse<ICategorieDepense[]>) => {
        if (res.body) {
          this.categoriedepenses = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onErrorCategorie(res.message)
    );
    //this.handleNavigation();
  }

  ngOnDestroy(): void {
    // this.eventManager.destroy(this.eventSubscriber);
    console.log('ngOnDestroy()');
  }

  trackId(index: number, item: IRegistreAchat): any {
    return item.id;
  }

  trackCategorieDepenseById(index: number, item: ICategorieDepense): any {
    return item.id;
  }

  registerChangeInRegistreAchats(): void {
    // this.eventSubscriber = this.eventManager.subscribe('registreAchatListModification', response => this.loadAll());
    console.log('registerChangeInRegistreAchats()');
  }

  /* sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    } */

  paiementRegistreAchat(registreAchat: IRegistreAchat): NgbModalRef {
    this.modalRef = this.modalService.open(PaiementRegistreAchatViaOperationComponent, { size: 'lg', backdrop: 'static', centered: true });
    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.registreAchat = registreAchat;

    this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
      if (emit === 'success ajout') {
        this.isPaid = true;
        this.afficheMessage('Paiement registre achat effectué avec succès.', 'success');
        this.handleNavigation();
      }
    });
    return this.modalRef;
  }

  getFacturesCategorieDepense(id: number): void {
    this.loadPage();
    setTimeout(() => {
      if (typeof id !== 'undefined' && this.registreAchats) {
        this.factureCategorieDepense = this.registreAchats
          .filter(registreAchat => registreAchat?.categorieDepense?.id === id)
          .sort(function (a, b) {
            return a.referenceFacture! < b.referenceFacture! ? -1 : 1;
          });
      } else {
        this.factureCategorieDepense = this.registreAchats;
      }
      if (this.factureCategorieDepense) {
        this.totalItems = this.factureCategorieDepense.length;
        this.queryCount = this.factureCategorieDepense.length;
      }
    }, 500); // Timeout set to 1000 milliseconds (1 second)
  }

  /* protected paginateRegistreAchats(data: IRegistreAchat[], headers: HttpHeaders) {
        //this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        // this.totalItems = data.length;
        this.queryCount = this.totalItems;
        this.registreAchats = data;
        //Affichage Facture selon la Catégorie de Dépenses
        this.factureCategorieDepense = this.registreAchats;
    }

    protected onError(errorMessage: string) {
        // this.jhiAlertService.error(errorMessage, null, null);
        console.log('errorMessage', errorMessage);
    } */

  searchFactureGlobale(): void {
    if (this.numberSearched !== undefined && this.id_structure_connect) {
      this.registreAchatService.findFactureByReference(this.id_structure_connect, this.numberSearched).subscribe(
        (res: HttpResponse<IRegistreAchat>) => {
          if (res.body) {
            this.factureCategorieDepense = [];
            this.factureCategorieDepense.push(res.body);
          }
        },
        (res: HttpErrorResponse) => {
          res.error;
          this.factureCategorieDepense = [];
        }
      );
    }
  }

  protected sort(): string[] {
    let result: string[];
    result = [];
    if (this.predicate && this.reverse) {
      const trie = `${this.predicate},${this.reverse ? 'asc' : 'desc'}`;
      result = [trie];
      if (this.predicate !== 'id') {
        result.push('id');
      }
    }
    return result;
  }

  protected onSuccess(data: IRegistreAchat[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['registre-achats'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.registreAchats = data ?? [];
    this.ngbPaginationPage = this.page;
    //this.factureCategorieDepense = this.registreAchats;

    //console.log('DATAAA', this.registreAchats);
  }

  protected onErrorCategorie(msg: string): void {
    this.afficheMessage(msg, 'danger');
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }

  protected handleNavigation(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page');
      const pageNumber = page !== null ? +page : 1;
      const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page || this.isPaid === true || predicate !== this.predicate || ascending !== this.ascending) {
        this.isPaid = false;
        this.predicate = predicate;
        this.ascending = ascending;
        this.loadPage(pageNumber, true);
      }
    });
  }
}
