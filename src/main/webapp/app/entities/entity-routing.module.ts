import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ParrainageModule } from './parrainage/parrainage.module';

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: 'historique',
        data: { pageTitle: 'historique' },
        loadChildren: () => import('./historique/historique.module').then(m => m.HistoriqueModule),
      },
      {
        path: 'beneficiaire',
        data: { pageTitle: 'beneficiaire' },
        loadChildren: () => import('./beneficiaire/beneficiaire.module').then(m => m.BeneficiaireModule),
      },
      {
        path: 'beneficiaireAjour',
        data: { pageTitle: 'beneficiaire A jour' },
        loadChildren: () => import('./beneficiaireAjour/beneficiaire-ajour.module').then(m => m.BeneficiaireAjourModule),
      },
      {
        path: 'beneficiaireNonAjour',
        data: { pageTitle: 'beneficiaire Non A jour' },
        loadChildren: () => import('./beneficiaireNonAjour/beneficiaire-Non-ajour.module').then(m => m.BeneficiaireNonAjourModule),
      },
      {
        path: 'historique-benef',
        data: { pageTitle: 'Historique bénéficiaire' },
        loadChildren: () => import('./historiquebenefquitte/historiquebenefquitte.module').then(m => m.HistoriquebenefquitteModule),
      },
      {
        path: 'adhesion',
        data: { pageTitle: 'adhesion' },
        loadChildren: () => import('./adhesion/adhesion.module').then(m => m.AdhesionModule),
      },
      {
        path: 'relation',
        data: { pageTitle: 'relation' },
        loadChildren: () => import('./relation/relation.module').then(m => m.RelationModule),
      },
      {
        path: 'groupe',
        data: { pageTitle: 'groupe' },
        loadChildren: () => import('./groupe/groupe.module').then(m => m.GroupeModule),
      },
      {
        path: 'type-groupe',
        data: { pageTitle: 'type-groupe' },
        loadChildren: () => import('./type-groupe/type-groupe.module').then(m => m.TypeGroupeModule),
      },
      {
        path: 'transfert',
        data: { pageTitle: 'transfert' },
        loadChildren: () => import('./transfert/transfert.module').then(m => m.TransfertModule),
      },
      {
        path: 'titulaire',
        data: { pageTitle: 'titulaire' },
        loadChildren: () => import('./titulaire/titulaire.module').then(m => m.TitulaireModule),
      },
      {
        path: 'coupon-garantie',
        data: { pageTitle: 'coupon-garantie' },
        loadChildren: () => import('./coupon-garantie/coupon-garantie.module').then(m => m.CouponGarantieModule),
      },
      {
        path: 'carte',
        data: { pageTitle: 'carte' },
        loadChildren: () => import('./carte/carte.module').then(m => m.CarteModule),
      },
      {
        path: 'profil-prestataire',
        data: { pageTitle: 'profil-prestataire' },
        loadChildren: () => import('./profil-prestataire/profil-prestataire.module').then(m => m.ProfilPrestataireModule),
      },
      {
        path: 'prestataire-soin',
        data: { pageTitle: 'prestataire-soin' },
        loadChildren: () => import('./prestataire-soin/prestataire-soin.module').then(m => m.PrestataireSoinModule),
      },
      {
        path: 'pharmacie',
        data: { pageTitle: 'udamgatewayApp.pharmacie.home.title' },
        loadChildren: () => import('./pharmacie/pharmacie.module').then(m => m.PharmacieModule),
      },
      {
        path: 'bon-pharmacie',
        data: { pageTitle: 'bon-pharmacie' },
        loadChildren: () => import('./bon-pharmacie/bon-pharmacie.module').then(m => m.BonPharmacieModule),
      },
      {
        path: 'cotisation',
        data: { pageTitle: 'cotisation' },
        loadChildren: () => import('./cotisation/cotisation.module').then(m => m.CotisationModule),
      },
      {
        path: 'type-cotisation',
        data: { pageTitle: 'type-cotisation' },
        loadChildren: () => import('./type-cotisation/type-cotisation.module').then(m => m.TypeCotisationModule),
      },
      {
        path: 'intervalle',
        data: { pageTitle: 'intervalle' },
        loadChildren: () => import('./intervalle/intervalle.module').then(m => m.IntervalleModule),
      },
      {
        path: 'option',
        data: { pageTitle: 'option' },
        loadChildren: () => import('./option/option.module').then(m => m.OptionModule),
      },
      {
        path: 'convention',
        data: { pageTitle: 'convention' },
        loadChildren: () => import('./convention/convention.module').then(m => m.ConventionModule),
      },
      {
        path: 'saisie-fact-g',
        data: { pageTitle: 'saisie-fact-g' },
        loadChildren: () => import('./saisie-fact-g/saisie-fact-g.module').then(m => m.SaisieFactGModule),
      },

      {
        path: 'reception-fact-g',
        data: { pageTitle: 'reception-fact-g' },
        loadChildren: () => import('./reception-fact-g/reception-fact-g.module').then(m => m.ReceptionFactGModule),
      },

      {
        path: 'traitement-fact-g',
        data: { pageTitle: 'traitement-fact-g' },
        loadChildren: () => import('./traitement-fact-g/traitement-fact-g.module').then(m => m.TraitementFactGModule),
      },

      {
        path: 'medicament-eligible',
        data: { pageTitle: 'medicament-eligible' },
        loadChildren: () => import('./medicament-eligible/medicament-eligible.module').then(m => m.MedicamentEligibleModule),
      },

      {
        path: 'fact-g-traitees',
        data: { pageTitle: 'fact-g-traitees' },
        loadChildren: () => import('./fact-g-traitees/fact-g-traitees.module').then(m => m.FactGTraiteesModule),
      },

      {
        path: 'fact-indiv-gen',
        data: { pageTitle: 'fact-indiv-gen' },
        loadChildren: () => import('./fact-indiv-gen/fact-indiv-gen.module').then(m => m.FactIndivGenModule),
      },
      {
        path: 'detail-convention',
        data: { pageTitle: 'detail-convention' },
        loadChildren: () => import('./detail-convention/detail-convention.module').then(m => m.DetailConventionModule),
      },
      {
        path: 'type-beneficiaire',
        data: { pageTitle: 'type-beneficiaire' },
        loadChildren: () => import('./type-beneficiaire/type-beneficiaire.module').then(m => m.TypeBeneficiaireModule),
      },

      {
        path: 'exclusion-medicament',
        data: { pageTitle: 'exclusion-medicament' },
        loadChildren: () => import('./exclusion-medicament/exclusion-medicament.module').then(m => m.ExclusionMedicamentModule),
      },

      {
        path: 'medicament-rupture',
        data: { pageTitle: 'medicament-rupture' },
        loadChildren: () => import('./medicament-rupture/medicament-rupture.module').then(m => m.MedicamentRuptureModule),
      },

      {
        path: 'exclusion-service',
        data: { pageTitle: 'exclusion-service' },
        loadChildren: () => import('./exclusion-service/exclusion-service.module').then(m => m.ExclusionServiceModule),
      },

      {
        path: 'exclusion-prestation',
        data: { pageTitle: 'exclusion-prestation' },
        loadChildren: () => import('./exclusion-prestation/exclusion-prestation.module').then(m => m.ExclusionPrestationModule),
      },

      {
        path: 'visite',
        data: { pageTitle: 'visite' },
        loadChildren: () => import('./visite/visite.module').then(m => m.VisiteModule),
      },
      {
        path: 'detail-visite',
        data: { pageTitle: 'detail-visite' },
        loadChildren: () => import('./detail-visite/detail-visite.module').then(m => m.DetailVisiteModule),
      },
      {
        path: 'traitement',
        data: { pageTitle: 'traitement' },
        loadChildren: () => import('./traitement/traitement.module').then(m => m.TraitementModule),
      },
      {
        path: 'type-traitement',
        data: { pageTitle: 'type-traitement' },
        loadChildren: () => import('./type-traitement/type-traitement.module').then(m => m.TypeTraitementModule),
      },
      {
        path: 'paquet-soin',
        data: { pageTitle: 'paquet-soin' },
        loadChildren: () => import('./paquet-soin/paquet-soin.module').then(m => m.PaquetSoinModule),
      },

      {
        path: 'tarification-forfaitaire',
        data: { pageTitle: 'tarification-forfaitaire' },
        loadChildren: () => import('./tarification-forfaitaire/tarification-forfaitaire.module').then(m => m.TarificationForfaitaireModule),
      },
      {
        path: 'type-piece',
        data: { pageTitle: 'type-piece' },
        loadChildren: () => import('./type-piece/type-piece.module').then(m => m.TypePieceModule),
      },
      {
        path: 'assureur',
        data: { pageTitle: 'assureur' },
        loadChildren: () => import('./assureur/assureur.module').then(m => m.AssureurModule),
      },
      {
        path: 'compte-assureur',
        data: { pageTitle: 'Compte Assureur' },
        loadChildren: () => import('./compte-assureur/compte-assureur.module').then(m => m.CompteAssureurModule),
      },
      {
        path: 'regime-type-plan-comptable',
        data: { pageTitle: 'Type plan comptable' },
        loadChildren: () =>
          import('./regime-type-plan-comptable/regime-type-plan-comptable.module').then(m => m.RegimeTypePlanComptableModule),
      },
      {
        path: 'type-plan-comptable',
        data: { pageTitle: 'Type plan comptable' },
        loadChildren: () => import('./type-plan-comptable/type-plan-comptable.module').then(m => m.TypePlanComptableModule),
      },
      {
        path: 'schema-comptable',
        data: { pageTitle: 'Schéma comptable' },
        loadChildren: () => import('./schema-comptable/schema-comptable.module').then(m => m.SchemaComptableModule),
      },
      {
        path: 'nature-operation',
        data: { pageTitle: 'Nature Opération' },
        loadChildren: () => import('./nature-operation/nature-operation.module').then(m => m.NatureOperationModule),
      },
      {
        path: 'exercices',
        data: { pageTitle: 'Exercice' },
        loadChildren: () => import('./exercice/exercice.module').then(m => m.ExerciceModule),
      },
      {
        path: 'caisse',
        data: { pageTitle: 'Caisse' },
        loadChildren: () => import('./caisse/caisse.module').then(m => m.CaisseModule),
      },
      {
        path: 'compte-bancaire',
        data: { pageTitle: 'Compte Bancaire' },
        loadChildren: () => import('./compte-bancaire/compte-bancaire.module').then(m => m.CompteBancaireModule),
      },
      {
        path: 'operation',
        data: { pageTitle: 'Opération' },
        loadChildren: () => import('./operation/operation.module').then(m => m.OperationModule),
      },
      {
        path: 'journal',
        data: { pageTitle: 'Journal' },
        loadChildren: () => import('./journal/journal.module').then(m => m.JournalModule),
      },
      {
        path: 'registre-achats',
        data: { pageTitle: "Régistre d'achat" },
        loadChildren: () => import('./registre-achat/registre-achat.module').then(m => m.RegistreAchatModule),
      },
      {
        path: 'paiement-achats',
        data: { pageTitle: "Paiement d'achat" },
        loadChildren: () => import('./paiement-achat/paiement-achat.module').then(m => m.PaiementAchatModule),
      },
      {
        path: 'bilan-ouverture',
        data: { pageTitle: 'Bilan Ouverture' },
        loadChildren: () => import('./bilan-ouverture/bilan-ouverture.module').then(m => m.BilanOuvertureModule),
      },
      {
        path: 'etats',
        data: { pageTitle: 'Etats' },
        loadChildren: () => import('./etats/etats.module').then(m => m.EtatsModule),
      },
      {
        path: 'account-cotisation',
        data: { pageTitle: 'Account Cotisation' },
        loadChildren: () => import('./account-cotisation/account-cotisation.module').then(m => m.AccountCotisationModule),
      },
      {
        path: 'forfait',
        data: { pageTitle: 'Forfaits' },
        loadChildren: () => import('./forfait/forfait.module').then(m => m.ForfaitModule),
      },

      {
        path: 'suivi_actes',
        data: { pageTitle: 'Suivi-actes' },
        loadChildren: () => import('./suivi/suivi.module').then(m => m.SuiviModule),
      },

      {
        path: 'parrainage',
        data: { pageTitle: 'Parrainage traite' },
        loadChildren: () => import('./parrainage/parrainage.module').then(m => m.ParrainageModule),
      },

      {
        path: 'parrainage-beneficiaire',
        data: { pageTitle: 'Beneficiaire CSU' },
        loadChildren: () => import('./parrainage-beneficiaire/parrainage-beneficiaire.module').then(m => m.BeneficiaireModule),
      },

      /* {
        path: 'suivi/medicaments',
        data: { pageTitle: 'Suivi-medicaments' },
        loadChildren: () => import('./suivi/suivi.module').then(m => m.SuiviModule),
      },

      {
        path: 'suivi/palmares',
        data: { pageTitle: 'Suivi-palmares' },
        loadChildren: () => import('./suivi/suivi.module').then(m => m.SuiviModule),
      },*/

      {
        path: 'rapport',
        data: { pageTitle: 'Rapport-actes' },
        loadChildren: () => import('./rapport/rapport.module').then(m => m.RapportModule),
      },

      /* jhipster-needle-add-entity-route - JHipster will add entity modules routes here */
    ]),
  ],
})
export class EntityRoutingModule {}
