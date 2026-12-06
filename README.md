# Budget Essentiel

Application de budget pour les personnes en Suisse avec un **petit revenu**, un **revenu irrégulier** ou une **rente AI** (assurance-invalidité).
Elle est construite à partir de [Budget-save](https://github.com/IamColonel/Budget-save) (« Mon Budget Suisse ») : même design, même fonctionnement (une seule page, installable, 100 % locale), mais le contenu est entièrement adapté.

## Ce qui change par rapport à Budget-save

| Budget-save | Budget Essentiel |
|---|---|
| Salaire brut, 13ᵉ, bonus | Rente AI, PC, allocation pour impotent, rente LPP, salaire variable, chômage, aide sociale, allocations, pensions |
| Revenu fixe | Revenu **variable** : le budget se base sur le **mois le plus bas** |
| 3ᵉ pilier, LPP, immobilier, placements | Retirés : sans objet pour ce public |
| Modèle 50/30/20 | **Reste pour vivre** par semaine et par jour, et **ordre de priorité** des factures (logement, santé, énergie, nourriture…) |
| Jour de paie | **Mois jour par jour** : la rente arrive le 20 mais le loyer part le 1er ? L'app calcule l'avance nécessaire |
| Suivi réel | **Carnet du mois** : dépenses au fil des jours, « il vous reste X par jour », factures cochées |
| — | **Aides à vérifier** (PC, subsides, Serafe, API, carte d'accompagnement, CarteCulture, aide au logement…) |
| — | **Estimation des PC** (montants légaux 2026, art. 10 LPC) |
| Dettes : méthode avalanche | Dettes **prioritaires**, **minimum vital** insaisissable, revenus qui ne peuvent pas être saisis |
| — | Petite **réserve** et grosses factures à provisionner |
| Impôts (simulateur) | Onglet **Impôts** : cantonal, communal, fédéral, taxe véhicule + **calculateur facultatif** avec mise de côté mensuelle automatique au jour choisi |
| Assurances | Onglet **Assurances** : LAMal, complémentaire, ménage/RC, voiture, protection juridique, autres, avec délais de résiliation et conseils |
| Épargne cash | **Épargne « on n'y touche pas »** (virements automatiques vers un compte bloqué) + réserve pour imprévus |
| Objectifs de vie | **Projets de vie** (cadeaux de Noël, vacances, voiture…) avec montant mensuel, projets annuels qui se renouvellent |
| Comptes & fortune | **Comptes & fortune** avec historique mensuel et graphique, lien avec les règles de fortune des PC |
| Jour de paie | **Jour de chaque mise de côté** réglable (global ou ligne par ligne) et **ordres permanents à programmer**, regroupés par jour et par compte |
| — | **Foyer & comptes** : personnes du ménage et comptes **individuels**, **joints** (couple) ou **communs** (plusieurs personnes). Chaque revenu est attribué au compte où il arrive, chaque facture ou dépense au compte d'où elle part et à la personne qui la paie (ou « partagé »). Partage des dépenses communes **au prorata des revenus**, **à parts égales** ou en **% fixes**. Onglet **Qui paie quoi** : part de chacun, solde de chaque compte et **virements à programmer entre les comptes** (repris dans les ordres permanents) |
| — | Adresses d'aide gratuite (Pro Infirmis, Caritas, CSP, Dettes Conseils Suisse, La Main Tendue 143) |

## Accessibilité
- Bouton **A+** pour agrandir le texte (2 niveaux), mode sombre, textes plus grands par défaut.
- Grandes zones à toucher sur téléphone, navigation en bas de l'écran.
- Langage simple et sans jugement. Bouton **Imprimer** pour apporter son budget à un rendez-vous.

## Données
Tout reste dans le navigateur (`localStorage`, clé `budget_essentiel_v1`, différente de celle de Budget-save : les deux apps peuvent cohabiter sur le même site GitHub Pages). Export / import en fichier JSON.

## Montants légaux
Regroupés dans l'objet `LEGAL` au début du script de `index.html`, à mettre à jour chaque année. Les calculs sont des estimations simplifiées et ne remplacent pas une décision officielle.

## Lancer en local
```
python -m http.server 8765
```
puis ouvrir http://localhost:8765.
