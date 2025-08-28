import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Subject, Subscription } from 'rxjs';
import { debounceTime, filter, map } from 'rxjs/operators';
import { ExerciceService } from './exercice.service';
import { EtatExercice, IExercice } from './model/exercice.model';
import { AccountService } from 'app/core/auth/account.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'jhi-exercice',
  templateUrl: './exercice.component.html',
})
export class ExerciceComponent implements OnInit {
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  currentAccount: any;
  exercices?: IExercice[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  previousPage: any;
  reverse: any;
  id_structure_connect?: number;

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    public datepipe: DatePipe,
    protected exerciceService: ExerciceService,
    // protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    // protected eventManager: JhiEventManager,
    protected stateStorageService: StateStorageService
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

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.exerciceService
      .queryByStructure({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
        structureId: this.id_structure_connect,
      })
      .subscribe(
        (res: HttpResponse<IExercice[]>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  transition(): void {
    this.router.navigate(['/exercices/structure'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    });
    // this.loadAll();
  }

  clear(): void {
    this.page = 0;
    this.router.navigate([
      '/exercices/structure',
      {
        page: this.page,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    ]);
    // this.loadAll();
  }

  ngOnInit(): void {
    this.initMessage();
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    this.handleNavigation();
    /* this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInExercices(); */
  }

  /* ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    } */

  trackId(index: number, item: IExercice): any {
    return item.id;
  }

  /* registerChangeInExercices() {
        this.eventSubscriber = this.eventManager.subscribe('exerciceListModification', response =>{
            this.onError(response.content);
            this.loadAll()});
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    } */

  setOpen(exercice: IExercice): void {
    exercice.etat = EtatExercice.OUVERT;

    if (this.id_structure_connect) {
      this.exerciceService.findExerciceOpenByStructure(this.id_structure_connect).subscribe(
        (res: HttpResponse<IExercice>) => {
          if (res.body === undefined) {
            this.exerciceService.update(exercice).subscribe(
              (resExercice: HttpResponse<IExercice>) => {
                exercice.etat = EtatExercice.FERME;
                this.afficheMessage('Ouverture Exercice réussie !', 'success');
                this.handleNavigation();
              },
              (resExercice: HttpErrorResponse) => this.afficheMessage('Echec ouverture Exercice!', 'danger')
            );
          } else {
            exercice.etat = EtatExercice.FERME;
            this.afficheMessage('Un exerice est déjà ouvert !', 'danger');
            this.handleNavigation();
          }
        },
        (res: HttpErrorResponse) => {
          this.exerciceService.update(exercice).subscribe(
            (resExercice2: HttpResponse<IExercice>) => {
              this.afficheMessage('Ouverture Exercice réussie !', 'success');
              this.handleNavigation();
            },
            (resExercice2: HttpErrorResponse) => this.afficheMessage('Echec ouverture Exercice !', 'danger')
          );
        }
      );
    }
  }

  setClose(exercice: IExercice): void {
    /* let exerciceUpdate: IExercice = {
            id: exercice.id,
            structureId: exercice.structureId,
            annee: exercice.annee,


        } */
    exercice.etat = EtatExercice.FERME;

    this.exerciceService.update(exercice).subscribe(
      (res: HttpResponse<IExercice>) => {
        this.afficheMessage('Fermeture Exercice réussie !', 'success');
        this.handleNavigation();
      },
      (res: HttpErrorResponse) => this.afficheMessage('Echec fermeture Exercice !', 'danger')
    );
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

  protected onSuccess(data: IExercice[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['exercices'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.exercices = data ?? [];
    this.ngbPaginationPage = this.page;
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
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        this.loadPage(pageNumber, true);
      }
    });
  }
}
