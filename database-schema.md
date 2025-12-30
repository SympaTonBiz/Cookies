# Schéma de Base de Données WMS

## 1.1 Vue d'ensemble — Les 14 tables par catégorie

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           RÉFÉRENTIELS (3)                                  │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐                              │
│  │ Produits │    │  Dépôts  │    │ Clients  │                              │
│  └────┬─────┘    └────┬─────┘    └────┬─────┘                              │
│       │               │               │                                     │
├───────┼───────────────┼───────────────┼─────────────────────────────────────┤
│       │               │               │                                     │
│       ▼               ▼               ▼                                     │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                        COUCHE INTENTION (5)                          │   │
│  │  ┌───────────┐ ┌─────────────┐ ┌───────────┐ ┌────────────┐        │   │
│  │  │ Commandes │ │ Réceptions  │ │  Retours  │ │ Inventaires│        │   │
│  │  └─────┬─────┘ │ fournisseurs│ │  clients  │ └──────┬─────┘        │   │
│  │        │       └──────┬──────┘ └─────┬─────┘        │              │   │
│  │        │              │              │              │              │   │
│  │        │       ┌──────────────┐      │              │              │   │
│  │        │       │ Mouvements   │      │              │              │   │
│  │        │       │  internes    │      │              │              │   │
│  │        │       └──────┬───────┘      │              │              │   │
│  └────────┼──────────────┼──────────────┼──────────────┼──────────────┘   │
│           │              │              │              │                    │
│           ▼              ▼              ▼              ▼                    │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                        COUCHE DÉCISION (2)                           │   │
│  │         ┌──────────────┐         ┌─────────────────┐                │   │
│  │         │ Réservations │         │ Ajustements     │                │   │
│  │         │  (CENTRALE)  │         │    stock        │                │   │
│  │         └──────┬───────┘         └────────┬────────┘                │   │
│  └────────────────┼──────────────────────────┼─────────────────────────┘   │
│                   │                          │                              │
│                   ▼                          ▼                              │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                        COUCHE EXÉCUTION (2)                          │   │
│  │    ┌────────────────┐                  ┌───────────┐                │   │
│  │    │ Sorties clients│                  │   Stock   │                │   │
│  │    └────────┬───────┘                  └─────┬─────┘                │   │
│  └─────────────┼────────────────────────────────┼──────────────────────┘   │
│                │                                │                           │
│                ▼                                ▼                           │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                        COUCHE TRAÇABILITÉ (2)                        │   │
│  │    ┌─────────────────────┐         ┌─────────────────────┐          │   │
│  │    │ Historique          │         │ Journal Imports     │          │   │
│  │    │ mouvements internes │         │ Stock               │          │   │
│  │    └─────────────────────┘         └─────────────────────┘          │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 1.2 Schéma relationnel détaillé

```
                                    ┌─────────────┐
                                    │   CLIENTS   │
                                    │─────────────│
                                    │ PK: Record_ID│
                                    └──────┬──────┘
                                           │
                                           │ 1:N
                                           ▼
┌─────────────┐    1:N    ┌─────────────────────────────────┐    N:1    ┌─────────────┐
│  PRODUITS   │◄──────────│           COMMANDES             │──────────►│   DÉPÔTS    │
│─────────────│           │─────────────────────────────────│           │─────────────│
│ PK: Record_ID│           │ PK: Record_ID                   │           │ PK: Record_ID│
└──────┬──────┘           │ FK: Produit, Dépôt source,      │           └──────┬──────┘
       │                  │     Client                       │                  │
       │                  └───────────────┬─────────────────┘                  │
       │                                  │                                     │
       │                                  │ 1:N                                 │
       │                                  ▼                                     │
       │                  ┌─────────────────────────────────┐                  │
       │       N:1        │         RÉSERVATIONS            │      N:1         │
       │◄─────────────────│─────────────────────────────────│─────────────────►│
       │                  │ PK: Record_ID                   │                  │
       │                  │ FK: Commande, Produit, Dépôt,   │                  │
       │                  │     Stock                       │                  │
       │                  └───────────────┬─────────────────┘                  │
       │                                  │                                     │
       │                                  │ N:1                                 │
       │                                  ▼                                     │
       │                  ┌─────────────────────────────────┐                  │
       │       N:1        │            STOCK                │      N:1         │
       │◄─────────────────│─────────────────────────────────│─────────────────►│
       │                  │ PK: Record_ID                   │                  │
       │                  │ FK: Produit, Dépôt              │                  │
       │                  │ UK: Clé Stock (Produit::Dépôt)  │                  │
       │                  └───────────────┬─────────────────┘                  │
       │                                  │                                     │
       │                                  │ 1:N (écrit par 8 workflows)        │
       │                                  │                                     │
       ▼                                  ▼                                     ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                           TABLES QUI ÉCRIVENT DANS STOCK                         │
├──────────────┬──────────────┬──────────────┬──────────────┬──────────────────────┤
│   Sorties    │  Réceptions  │   Retours    │ Ajustements  │    Mouvements        │
│   clients    │ fournisseurs │   clients    │    stock     │     internes         │
├──────────────┼──────────────┼──────────────┼──────────────┼──────────────────────┤
│ -stock       │ +stock       │ +stock       │ ±stock       │ -source, +dest       │
└──────────────┴──────────────┴──────────────┴──────────────┴──────────────────────┘
                                      │
                                      │ Tous créent
                                      ▼
                        ┌─────────────────────────────┐
                        │ HISTORIQUE MOUVEMENTS       │
                        │ INTERNES                    │
                        │─────────────────────────────│
                        │ PK: Record_ID               │
                        │ FK: Produit, Dépôt source,  │
                        │     Dépôt destination,      │
                        │     + lien vers table source│
                        └─────────────────────────────┘
```

---

## 1.3 Dictionnaire de données complet

### TABLE : Produits (Référentiel)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Record_ID | Formule (RECORD_ID) | PK | Identifiant unique Airtable |
| Nom produit | Texte | NOT NULL, Champ principal | Nom affiché |
| SKU / Code produit | Texte | UNIQUE | Référence interne |
| Stock | Lien→ Stock | (1:N) | Lignes de stock pour ce produit |
| Réservations | Lien→ Réservations | (1:N) | Réservations sur ce produit |
| Commandes | Lien→ Commandes | (1:N) | Commandes de ce produit |
| Mouvements internes | Lien→ Mouvements internes | (1:N) | — |
| Historique mouvements internes | Lien→ Historique | (1:N) | — |
| Ajustements stock | Lien→ Ajustements | (1:N) | — |
| Sorties clients | Lien→ Sorties | (1:N) | — |
| Réceptions fournisseurs | Lien→ Réceptions | (1:N) | — |
| Inventaires | Lien→ Inventaires | (1:N) | — |
| Retours clients | Lien→ Retours | (1:N) | — |

---

### TABLE : Dépôts (Référentiel)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Record_ID | Formule (RECORD_ID) | PK | Identifiant unique |
| Nom du dépôt | Texte | NOT NULL, Champ principal | Nom affiché |
| Rue | Texte | — | Adresse |
| Ville | Texte | — | — |
| Code postal | Texte | — | — |
| CP_norm | Formule | — | Code postal normalisé 5 chiffres |
| CP_valide | Formule | — | "OK" ou "NOK" |
| Stock | Lien→ Stock | (1:N) | Lignes de stock dans ce dépôt |
| Réservations | Lien→ Réservations | (1:N) | — |
| Cmd – Source | Lien→ Commandes | (1:N) | Commandes depuis ce dépôt |
| Stock total (toutes références) | Rollup (SUM) | — | Somme Quantité disponible |
| Réservé total (dernier run) | Rollup (SUM) | — | Somme Quantité réservée |
| Nb cmd (source) | Rollup (COUNT) | — | Nombre de commandes |
| Mouvements internes (Dépôt source) | Lien→ Mouvements | (1:N) | — |
| Mouvements internes (Dépôt destination) | Lien→ Mouvements | (1:N) | — |
| *(idem pour Historique, Ajustements, Sorties, Réceptions, Inventaires, Retours)* | | | |

---

### TABLE : Clients (Référentiel)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Record_ID | Formule (RECORD_ID) | PK | Identifiant unique |
| Nom client | Texte | NOT NULL, Champ principal | — |
| Adresse | Texte | — | — |
| Ville | Texte | — | — |
| Code postal | Texte | — | — |
| CP_norm | Formule | — | Normalisé |
| CP_valide | Formule | — | Validation |
| Téléphone | Texte | — | — |
| Email | Texte | — | — |
| Latitude | Nombre | ⚠️ Doit être décimal | Géoloc |
| Longitude | Nombre | ⚠️ Doit être décimal | Géoloc |
| Commandes | Lien→ Commandes | (1:N) | — |

---

### TABLE : Commandes (Intention)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Record_ID | Formule (RECORD_ID) | PK | — |
| ID commande | Texte | Champ principal | Identifiant métier |
| Produit | Lien→ Produits | (N:1) FK | |
| Quantité | Nombre (entier) | NOT NULL | Quantité commandée |
| Dépôt source | Lien→ Dépôts | (N:1) FK | D'où sortir |
| Clients | Lien→ Clients | (N:1) FK | |

#### STATUT

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| État | Select | À vérifier / Stock OK / Stock PARTIEL / Stock KO | Résultat allocation |
| Statut logistique | Select | À préparer / En préparation / Préparée / Partiellement préparée / Expédiée / Partiellement expédiée / Annulée | Cycle de vie métier |
| État technique | Select | À traiter / En traitement / Terminé / Erreur | Cycle workflow |
| Priorité | Select | Haute / Moyenne / Basse | — |

#### RÉSERVATION

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Réservations | Lien→ Réservations | (1:N) | Réservations créées |
| Reserved_Qty | Nombre | — | Quantité effectivement réservée |
| Qty_stock_before | Nombre | — | Stock avant allocation |
| Qty_stock_after | Nombre | — | Stock après allocation |

#### PRÉPARATION

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| GO Prépa ? | Checkbox | — | Déclenche WF2 |
| Quantité préparée | Nombre | — | — |
| Quantité expédiée | Nombre | — | — |
| Reste_à_livrer | Formule | MAX(0, Quantité - Quantité expédiée) | — |
| Date préparation | Date | — | — |
| Date expédition | Date | — | — |

#### LIVRAISON

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Date de livraison souhaitée | Date | — | — |
| Rue | Texte long | — | Adresse livraison |
| Ville | Texte | — | — |
| Code postal | Texte | — | — |
| CP_norm | Formule | — | — |
| CP_valide | Formule | — | — |

#### LIENS SORTANTS

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Sorties clients | Lien→ Sorties clients | (1:N) | — |
| Retours clients | Lien→ Retours clients | (1:N) | — |

#### TECHNIQUE (pattern standard)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Mode simulation | Checkbox | — | Test sans impact |
| run_id | Texte | — | Traçabilité |
| locked_by | Texte | — | Qui a verrouillé |
| locked_at | Date | — | Quand |
| Éligible (calc) | Formule | 1 si traitable, 0 sinon | Anti-collision |
| processed_at | Date | — | Quand traité |
| error_code | Texte | — | Code erreur |
| error_message | Texte | — | Détail erreur |

---

### TABLE : Réservations (Décision) — CENTRALE

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Name | Formule | Champ principal | "RES-{ID} \| {Produit} @ {Dépôt} \| Q={Qty} \| {Statut}" |
| Commande | Lien→ Commandes | (N:1) FK | Commande source |
| Produit | Lien→ Produits | (N:1) FK | |
| Dépôt | Lien→ Dépôts | (N:1) FK | |
| Stock | Lien→ Stock | (N:1) FK | Ligne de stock concernée |
| Quantité réservée | Nombre | NOT NULL | Quantité bloquée |
| Statut | Select | OK / PARTIEL / KO / Consommée / Annulée / Active | État de la réservation |
| Quantité disponible au moment de la réservation | Nombre | — | Snapshot pour audit |
| Réservé réel (calc) | Formule | IF(NOT simulation AND Statut IN (OK,PARTIEL), Qty, 0) | Pour calcul Stock |
| Mode Simulation | Checkbox | — | Test sans impact |
| Scénario | Texte | — | Nom du scénario de test |
| Reason | Texte long | — | Explication KO/PARTIEL — à copier vers Commande |
| Horodatage | Formule (CREATED_TIME) | — | Création |
| Dernière mise à jour | Formule (LAST_MODIFIED) | — | — |
| Batch_ID | Texte | — | ID du run d'allocation |
| Clé Réservation (tech) | Texte | — | Pour dédup/upsert |

#### Rôle central

- Créée par WF1 (Copilote) lors de l'allocation
- Statut mis à jour par WF1 (OK/PARTIEL/KO)
- Passée à "Consommée" par WF8 (Sortie validée)
- Passée à "Annulée" par WF3 (Annulation commande)
- Impacte Stock.Quantité réservée via Rollup ou WF

---

### TABLE : Stock (Exécution)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| # | Autonumber | PK visuel | — |
| Produit (link) | Lien→ Produits | (N:1) FK | |
| Dépôt (link) | Lien→ Dépôts | (N:1) FK | |
| Clé Stock (tech) | Formule | UK | "{Record produit}::{Record dépôt}" |
| Clé Stock Upsert (tech) | Texte | — | Pour import CSV |
| Quantité disponible | Nombre | NOT NULL, DEFAULT 0 | Stock physique |
| Quantité réservée | Nombre | DEFAULT 0 | Engagé par réservations |
| Disponible_num | Formule | — | MAX(Qté dispo - Qté réservée, 0) |

#### EMPLACEMENT

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Allée | Texte | — | — |
| Rangée | Texte | — | — |
| Niveau / Étage | Texte | — | — |
| Code emplacement | Texte | — | Composite ou manuel |

#### LIENS

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Réservations (link) | Lien→ Réservations | (1:N) | — |

#### TRAÇABILITÉ

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Source maj | Select | Manuel / Import / n8n / API / Inventaire / CSV / Sortie client / Ajustement / Réception / Annulation / Retour client | Qui a modifié en dernier |
| Dernière mise à jour | Formule (LAST_MODIFIED) | — | Auto |
| Dernier fichier importé | Texte | — | Nom du CSV |
| run_id | Texte | — | Traçabilité |

#### TECHNIQUE

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Record produit | Lookup | — | Pour clé composite |
| Record dépôt | Lookup | — | Pour clé composite |
| Clé Stock + Empl. (tech) | Texte | — | ⚠️ Potentiellement inutile |

#### 8 workflows écrivent ici

| Workflow | Action |
|----------|--------|
| WF1 (Copilote) | → Quantité réservée |
| WF2 (Commande→Sortie) | → indirect |
| WF3 (Annulation) | → -Quantité réservée |
| WF4 (Inventaire) | → = Quantité comptée |
| WF5 (Transferts) | → -source, +destination |
| WF6 (Ajustements) | → = Nouvelle quantité |
| WF7 (Retours) | → +Quantité disponible |
| WF8 (Sortie validée) | → -Quantité disponible, -Quantité réservée |
| WF9 (Réceptions) | → +Quantité disponible |
| WF10 (Import CSV) | → Upsert complet |

---

### TABLE : Sorties clients (Exécution)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| ID Sortie | Texte | Champ principal | Identifiant métier |
| Commande | Lien→ Commandes | (N:1) FK | |
| Produit | Lien→ Produits | (N:1) FK | |
| Dépôt source | Lien→ Dépôts | (N:1) FK | |
| Code emplacement source | Texte | — | Picking |
| Quantité prévue | Nombre | — | À sortir |
| Quantité réellement sortie | Nombre | — | Effectif |
| Statut sortie (métier) | Select | À traiter / En préparation / Préparée / Expédiée / Partielle / Annulée | Cycle métier |
| Commentaire | Texte long | — | — |
| Décrémentation OK ? | Checkbox | — | Stock décrémenté |
| Mouvement historique (lien) | Lien→ Historique | (N:1) | Trace créée |
| Clé Sortie (tech) | Texte | — | ⚠️ Non utilisé |

#### TECHNIQUE (pattern standard)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| État technique | Select | À traiter / En traitement / Terminé / Erreur | — |
| run_id | Texte | — | — |
| locked_by | Texte | — | — |
| locked_at | Texte | ⚠️ Doit être Date | — |
| Éligible (calc) | Formule | — | — |
| error_code | Texte | — | — |
| error_message | Texte | — | — |

---

### TABLE : Réceptions fournisseurs (Intention)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| ID Réception | Autonumber | PK, Champ principal | — |
| Fournisseur | Texte | — | Nom fournisseur |
| Bon de commande | Texte | — | Référence BC |
| Produit | Lien→ Produits | (N:1) FK | |
| Dépôt destination | Lien→ Dépôts | (N:1) FK | |
| Quantité attendue | Nombre | — | — |
| Quantité reçue | Nombre | — | Saisi par l'utilisateur |
| Date réception | Date | — | — |
| Statut réception | Select | À réceptionner / Réceptionnée / Partielle / Annulée | Métier |
| Commentaire | Texte long | — | — |
| Mouvement historique (lien) | Lien→ Historique | (N:1) | — |

#### TECHNIQUE

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| État technique | Select | — | — |
| run_id | Texte | — | — |
| locked_by | Texte | — | — |
| locked_at | Texte | ⚠️ Doit être Date | — |
| Éligible (calc) | Formule | Spécifique : inclut check Qté reçue > 0 | — |
| error_code | Texte | — | — |
| error_message | Texte | — | — |

---

### TABLE : Retours clients (Intention)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| ID Retour | Autonumber | Préfixe "RET-" | — |
| Commande | Lien→ Commandes | (N:1) FK | |
| Produit | Lien→ Produits | (N:1) FK | |
| Dépôt destination | Lien→ Dépôts | (N:1) FK | Où réintégrer |
| Quantité retournée | Nombre | — | — |
| Motif | Select | Défaut / Erreur livraison / Rétractation / Autre / ... | — |
| Commentaire | Texte long | — | — |
| Date retour | Date | — | — |
| Statut | Select | À valider / Validé / Réintégré / Refusé | Métier |
| Mouvement historique (lien) | Lien→ Historique | (N:1) | — |

#### TECHNIQUE

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| État technique | Select | — | — |
| run_id | Texte | — | — |
| locked_by | Texte | — | — |
| locked_at | Date | ✅ OK | — |
| Éligible (calc) | Formule | Check Statut = "Validé" ET Qté > 0 | — |
| error_code | Texte | — | — |
| error_message | Texte | — | — |

---

### TABLE : Inventaires (Intention)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| ID Inventaire | Autonumber | — | — |
| Produit | Lien→ Produits | (N:1) FK | |
| Dépôt | Lien→ Dépôts | (N:1) FK | |
| Quantité théorique | Nombre | — | Stock système |
| Quantité comptée | Nombre | — | Comptage physique |
| Écart | Formule | Comptée - Théorique | — |
| Écart (%) | Formule | ROUND(Écart / Théorique * 100, 1) | — |
| Date comptage | Date | — | — |
| Compteur | Texte | — | Qui a compté |
| Statut | Select | À compter / Compté / Validé / Annulé | Métier |
| Ajustement appliqué ? | Checkbox | — | Stock mis à jour |
| Mouvement historique (lien) | Lien→ Historique | (N:1) | — |

#### TECHNIQUE

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| État technique | Select | — | — |
| run_id | Texte | — | — |
| locked_by | Texte | — | — |
| locked_at | Date | ✅ OK | — |
| Éligible (calc) | Formule | Statut = "Validé" ET Écart ≠ 0 | — |
| error_code | Texte | — | — |
| error_message | Texte | — | — |

---

### TABLE : Mouvements internes (Intention)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| ID Mouvement | Texte | Champ principal | — |
| Date mouvement | Date | — | — |
| Produit | Lien→ Produits | (N:1) FK | |
| Quantité | Nombre | — | Demandée |
| Quantité réellement déplacée | Nombre (décimal) | — | Effective |
| Dépôt source | Lien→ Dépôts | (N:1) FK | |
| Dépôt destination | Lien→ Dépôts | (N:1) FK | |
| Code emplacement source | Texte | — | — |
| Code emplacement destination | Texte | — | — |
| Commentaire | Texte long | — | — |
| Effectué par | Texte | — | ⚠️ Toujours "Automatisation n8n" |
| Statut du mouvement | Select | À traiter / Effectué / Erreur | Métier |
| Historique mouvements internes | Lien→ Historique | (1:N) | — |
| Erreur détail | Texte long | — | — |

#### TECHNIQUE

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| État technique | Select | — | — |
| run_id | Texte | — | — |
| locked_by | Texte | — | — |
| locked_at | Date | ✅ OK | — |
| Éligible (calc) | Formule | ⚠️ Timeout = 1 min (trop court) | — |
| error_code | Texte | — | — |
| error_message | Texte | — | — |

---

### TABLE : Ajustements stock (Décision)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Id | Autonumber | Champ principal | — |
| Dépôt | Lien→ Dépôts | (N:1) FK | |
| Produit | Lien→ Produits | (N:1) FK | |
| Code emplacement | Texte | — | — |
| Empl. valide ? | Formule | Regex check | — |
| Ancienne quantité | Nombre | — | ⚠️ Devrait être auto-rempli depuis Stock |
| Nouvelle quantité | Nombre | — | Cible |
| Écart | Formule | Nouvelle - Ancienne | — |
| Raison | Texte long | — | Justification |
| Fait par | Texte | — | Responsable |
| Date | Formule (CREATED_TIME) | — | — |
| Clé Stock (tech) | Formule | Pour retrouver la ligne Stock | — |
| Record_ID (Produit) | Lookup | — | — |
| Record_ID (Dépôt) | Lookup | — | — |

#### TECHNIQUE

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| État technique | Select | — | — |
| run_id | Texte | — | — |
| locked_by | Texte | — | — |
| locked_at | Date | — | — |
| Éligible (calc) | Formule | Timeout 10 min | — |
| Commentaire technique | Texte long | — | — |
| error_code | Texte | — | — |
| error_message | Texte | — | — |

---

### TABLE : Historique mouvements internes (Traçabilité)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| ID Mouvement Historique | Texte | Champ principal | — |
| Date mouvement | Formule (LAST_MODIFIED) | — | — |
| Produit | Lien→ Produits | (N:1) | — |
| Quantité | Nombre | — | — |
| Dépôt source | Lien→ Dépôts | (N:1) | — |
| Dépôt destination | Lien→ Dépôts | (N:1) | — |
| Code emplacement source | Texte | — | — |
| Code emplacement destination | Texte | — | — |
| Type mouvement | Select | Interne / Sortie client / Ajustement / Entrée fournisseur / Retour client / Annulation / Inventaire | Catégorie |
| Statut final | Select | OK / Partiel / KO | Résultat |
| Commentaire | Texte long | — | Détail (écart, motif, etc.) |
| Effectué par | Texte | — | "Automatisation n8n" ou user |
| run_id | Texte | — | Corrélation |
| Date archivage | Formule (CREATED_TIME) | — | — |

#### LIENS RETOUR

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Mouvement d'origine | Lien→ Mouvements internes | (N:1) | — |
| Sorties clients | Lien→ Sorties clients | (N:1) | — |
| Réceptions fournisseurs | Lien→ Réceptions | (N:1) | — |
| Inventaires | Lien→ Inventaires | (N:1) | — |
| Retours clients | Lien→ Retours | (N:1) | — |
| Ajustements stock | Lien→ Ajustements | (N:1) | — |

---

### TABLE : Journal Imports Stock (Traçabilité)

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| Nom du fichier | Texte | Champ principal | — |
| Run ID | Texte | — | — |
| Date d'import | Date | — | — |
| Nombre de lignes traitées | Nombre | — | — |
| Nombre d'erreurs | Nombre | — | — |
| Durée d'exécution (s) | Nombre | — | — |
| Statut | Select | Succès / Erreurs | — |
| Détails (optionnel) | Texte long | — | — |
| Détails erreurs (optionnel) | Texte long | — | — |

---

## 1.4 Cardinalités résumées

| Relation | Cardinalité | Description |
|----------|-------------|-------------|
| Produit → Stock | 1:N | Un produit peut être dans plusieurs dépôts |
| Dépôt → Stock | 1:N | Un dépôt contient plusieurs produits |
| (Produit, Dépôt) → Stock | 1:1 | Clé unique composite |
| Client → Commandes | 1:N | Un client a plusieurs commandes |
| Commande → Réservations | 1:N | Une commande peut avoir plusieurs réservations (si split) |
| Commande → Sorties clients | 1:N | Une commande peut générer plusieurs sorties |
| Commande → Retours clients | 1:N | Une commande peut avoir plusieurs retours |
| Réservation → Stock | N:1 | Une réservation concerne une ligne de stock |
| Toutes tables opérationnelles → Historique | 1:N | Chaque opération crée une trace |

---

## 1.5 Pattern technique standard (contrat)

Toutes les tables opérationnelles **DOIVENT** avoir ces champs :

```
┌─────────────────────────────────────────────────────────────────┐
│                    CONTRAT TECHNIQUE                            │
├─────────────────────────────────────────────────────────────────┤
│ État technique    │ Select: À traiter/En traitement/Terminé/Erreur │
│ run_id           │ Texte: ID unique de l'exécution workflow     │
│ locked_by        │ Texte: Identifiant du workflow qui lock      │
│ locked_at        │ Date: Timestamp du verrouillage              │
│ Éligible (calc)  │ Formule: 1 si traitable, 0 sinon            │
│ error_code       │ Texte: Code erreur standardisé               │
│ error_message    │ Texte: Message détaillé                      │
└─────────────────────────────────────────────────────────────────┘
```

### Formule Éligible standard (timeout 5 min)

```
IF(
  AND(
    {État technique} = "À traiter",
    OR(
      {locked_at} = BLANK(),
      DATETIME_DIFF(NOW(), {locked_at}, "minutes") > 5
    )
  ),
  1,
  0
)
```

---

## Résumé des couches

| Couche | Tables | Rôle |
|--------|--------|------|
| **Référentiels** | Produits, Dépôts, Clients | Données de base stables |
| **Intention** | Commandes, Réceptions, Retours, Inventaires, Mouvements internes | Demandes/besoins métier |
| **Décision** | Réservations, Ajustements stock | Logique d'allocation et correction |
| **Exécution** | Sorties clients, Stock | État physique réel |
| **Traçabilité** | Historique mouvements, Journal Imports | Audit et debug |
