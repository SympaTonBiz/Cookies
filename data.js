/**
 * WMS - Warehouse Management System
 * Mocked Data for all 14 tables
 * Version 2.1
 */

const WMSData = {
    // =========================================================
    // Table: Produits
    // =========================================================
    produits: [
        { id: 'rec_prod_001', nom: 'Écran LED 27"', sku: 'ELEC-MON-27LED' },
        { id: 'rec_prod_002', nom: 'Clavier mécanique RGB', sku: 'ELEC-KB-MRGB' },
        { id: 'rec_prod_003', nom: 'Souris sans fil', sku: 'ELEC-MOU-WL01' },
        { id: 'rec_prod_004', nom: 'Casque audio Bluetooth', sku: 'ELEC-AUD-BT50' },
        { id: 'rec_prod_005', nom: 'Webcam HD 1080p', sku: 'ELEC-CAM-HD10' },
        { id: 'rec_prod_006', nom: 'Hub USB-C 7 ports', sku: 'ELEC-HUB-UC7P' },
        { id: 'rec_prod_007', nom: 'Disque SSD 1To', sku: 'STOR-SSD-1TB' },
        { id: 'rec_prod_008', nom: 'RAM DDR4 16Go', sku: 'COMP-RAM-16G4' },
        { id: 'rec_prod_009', nom: 'Câble HDMI 2m', sku: 'CABL-HDMI-2M' },
        { id: 'rec_prod_010', nom: 'Support écran réglable', sku: 'ACCS-SUP-MON' },
        { id: 'rec_prod_011', nom: 'Batterie externe 20000mAh', sku: 'ELEC-BAT-20K' },
        { id: 'rec_prod_012', nom: 'Chargeur USB-C 65W', sku: 'ELEC-CHG-65W' },
    ],

    // =========================================================
    // Table: Dépôts
    // =========================================================
    depots: [
        {
            id: 'rec_dep_001',
            nom: 'Entrepôt Paris Nord',
            rue: '15 Rue de la Logistique',
            ville: 'Saint-Denis',
            codePostal: '93200',
            stockTotal: 2450,
            reserveTotal: 320
        },
        {
            id: 'rec_dep_002',
            nom: 'Entrepôt Lyon',
            rue: '42 Avenue des Transports',
            ville: 'Vénissieux',
            codePostal: '69200',
            stockTotal: 1830,
            reserveTotal: 185
        },
        {
            id: 'rec_dep_003',
            nom: 'Entrepôt Marseille',
            rue: '8 Chemin du Port',
            ville: 'Marseille',
            codePostal: '13015',
            stockTotal: 1240,
            reserveTotal: 95
        },
        {
            id: 'rec_dep_004',
            nom: 'Entrepôt Lille',
            rue: '23 Boulevard Industriel',
            ville: 'Lesquin',
            codePostal: '59810',
            stockTotal: 980,
            reserveTotal: 140
        },
    ],

    // =========================================================
    // Table: Clients
    // =========================================================
    clients: [
        {
            id: 'rec_cli_001',
            nom: 'TechCorp France',
            adresse: '100 Avenue des Champs-Élysées',
            ville: 'Paris',
            codePostal: '75008',
            telephone: '01 42 56 78 90',
            email: 'contact@techcorp.fr'
        },
        {
            id: 'rec_cli_002',
            nom: 'Digital Solutions',
            adresse: '25 Rue de la République',
            ville: 'Lyon',
            codePostal: '69002',
            telephone: '04 72 34 56 78',
            email: 'info@digitalsolutions.fr'
        },
        {
            id: 'rec_cli_003',
            nom: 'InfoServices Pro',
            adresse: '8 Place Castellane',
            ville: 'Marseille',
            codePostal: '13006',
            telephone: '04 91 23 45 67',
            email: 'pro@infoservices.fr'
        },
        {
            id: 'rec_cli_004',
            nom: 'Nord Équipements',
            adresse: '45 Rue Faidherbe',
            ville: 'Lille',
            codePostal: '59000',
            telephone: '03 20 45 67 89',
            email: 'achats@nordequip.fr'
        },
        {
            id: 'rec_cli_005',
            nom: 'WebAgency Bordeaux',
            adresse: '12 Quai des Chartrons',
            ville: 'Bordeaux',
            codePostal: '33000',
            telephone: '05 56 78 90 12',
            email: 'hello@webagency-bdx.fr'
        },
    ],

    // =========================================================
    // Table: Stock
    // =========================================================
    stock: [
        { id: 'rec_stk_001', produitId: 'rec_prod_001', depotId: 'rec_dep_001', quantiteDisponible: 45, quantiteReservee: 12, allee: 'A', rangee: '01', niveau: '02', codeEmplacement: 'A01-R01-02', sourceMaj: 'Import', derniereMaj: '2025-12-22' },
        { id: 'rec_stk_002', produitId: 'rec_prod_001', depotId: 'rec_dep_002', quantiteDisponible: 32, quantiteReservee: 5, allee: 'B', rangee: '02', niveau: '01', codeEmplacement: 'B02-R02-01', sourceMaj: 'n8n', derniereMaj: '2025-12-22' },
        { id: 'rec_stk_003', produitId: 'rec_prod_002', depotId: 'rec_dep_001', quantiteDisponible: 120, quantiteReservee: 25, allee: 'A', rangee: '02', niveau: '03', codeEmplacement: 'A02-R02-03', sourceMaj: 'Import', derniereMaj: '2025-12-21' },
        { id: 'rec_stk_004', produitId: 'rec_prod_002', depotId: 'rec_dep_003', quantiteDisponible: 85, quantiteReservee: 0, allee: 'C', rangee: '01', niveau: '01', codeEmplacement: 'C01-R01-01', sourceMaj: 'Manuel', derniereMaj: '2025-12-20' },
        { id: 'rec_stk_005', produitId: 'rec_prod_003', depotId: 'rec_dep_001', quantiteDisponible: 200, quantiteReservee: 45, allee: 'A', rangee: '03', niveau: '01', codeEmplacement: 'A03-R03-01', sourceMaj: 'Réception', derniereMaj: '2025-12-22' },
        { id: 'rec_stk_006', produitId: 'rec_prod_003', depotId: 'rec_dep_002', quantiteDisponible: 150, quantiteReservee: 20, allee: 'B', rangee: '01', niveau: '02', codeEmplacement: 'B01-R01-02', sourceMaj: 'n8n', derniereMaj: '2025-12-21' },
        { id: 'rec_stk_007', produitId: 'rec_prod_004', depotId: 'rec_dep_001', quantiteDisponible: 60, quantiteReservee: 15, allee: 'A', rangee: '04', niveau: '02', codeEmplacement: 'A04-R04-02', sourceMaj: 'Import', derniereMaj: '2025-12-22' },
        { id: 'rec_stk_008', produitId: 'rec_prod_005', depotId: 'rec_dep_002', quantiteDisponible: 40, quantiteReservee: 8, allee: 'B', rangee: '03', niveau: '01', codeEmplacement: 'B03-R03-01', sourceMaj: 'Inventaire', derniereMaj: '2025-12-19' },
        { id: 'rec_stk_009', produitId: 'rec_prod_006', depotId: 'rec_dep_001', quantiteDisponible: 180, quantiteReservee: 30, allee: 'A', rangee: '05', niveau: '01', codeEmplacement: 'A05-R05-01', sourceMaj: 'n8n', derniereMaj: '2025-12-22' },
        { id: 'rec_stk_010', produitId: 'rec_prod_007', depotId: 'rec_dep_001', quantiteDisponible: 75, quantiteReservee: 22, allee: 'A', rangee: '06', niveau: '03', codeEmplacement: 'A06-R06-03', sourceMaj: 'Import', derniereMaj: '2025-12-21' },
        { id: 'rec_stk_011', produitId: 'rec_prod_007', depotId: 'rec_dep_003', quantiteDisponible: 50, quantiteReservee: 10, allee: 'C', rangee: '02', niveau: '02', codeEmplacement: 'C02-R02-02', sourceMaj: 'Transfert', derniereMaj: '2025-12-20' },
        { id: 'rec_stk_012', produitId: 'rec_prod_008', depotId: 'rec_dep_001', quantiteDisponible: 95, quantiteReservee: 18, allee: 'A', rangee: '07', niveau: '01', codeEmplacement: 'A07-R07-01', sourceMaj: 'Réception', derniereMaj: '2025-12-22' },
        { id: 'rec_stk_013', produitId: 'rec_prod_009', depotId: 'rec_dep_001', quantiteDisponible: 500, quantiteReservee: 50, allee: 'A', rangee: '08', niveau: '01', codeEmplacement: 'A08-R08-01', sourceMaj: 'Import', derniereMaj: '2025-12-22' },
        { id: 'rec_stk_014', produitId: 'rec_prod_010', depotId: 'rec_dep_002', quantiteDisponible: 35, quantiteReservee: 5, allee: 'B', rangee: '04', niveau: '01', codeEmplacement: 'B04-R04-01', sourceMaj: 'Manuel', derniereMaj: '2025-12-18' },
        { id: 'rec_stk_015', produitId: 'rec_prod_011', depotId: 'rec_dep_004', quantiteDisponible: 220, quantiteReservee: 35, allee: 'D', rangee: '01', niveau: '02', codeEmplacement: 'D01-R01-02', sourceMaj: 'n8n', derniereMaj: '2025-12-22' },
        { id: 'rec_stk_016', produitId: 'rec_prod_012', depotId: 'rec_dep_001', quantiteDisponible: 150, quantiteReservee: 20, allee: 'A', rangee: '09', niveau: '01', codeEmplacement: 'A09-R09-01', sourceMaj: 'Réception', derniereMaj: '2025-12-21' },
    ],

    // =========================================================
    // Table: Commandes
    // =========================================================
    commandes: [
        {
            id: 'rec_cmd_001',
            idCommande: 'CMD-2025-0001',
            produitId: 'rec_prod_001',
            clientId: 'rec_cli_001',
            depotSourceId: 'rec_dep_001',
            quantite: 10,
            quantitePreparee: 10,
            quantiteExpediee: 10,
            etat: 'Stock OK',
            priorite: 'Haute',
            statutLogistique: 'Expédiée',
            dateLivraisonSouhaitee: '2025-12-20',
            datePreparation: '2025-12-18',
            dateExpedition: '2025-12-19',
            rue: '100 Avenue des Champs-Élysées',
            ville: 'Paris',
            codePostal: '75008',
            etatTechnique: 'Terminé',
            goPrepa: true,
            modeSimulation: false,
            reservedQty: 10,
            resteALivrer: 0,
            processedAt: '2025-12-18',
            cloture: true
        },
        {
            id: 'rec_cmd_002',
            idCommande: 'CMD-2025-0002',
            produitId: 'rec_prod_003',
            clientId: 'rec_cli_002',
            depotSourceId: 'rec_dep_002',
            quantite: 25,
            quantitePreparee: 25,
            quantiteExpediee: 0,
            etat: 'Stock OK',
            priorite: 'Moyenne',
            statutLogistique: 'Préparée',
            dateLivraisonSouhaitee: '2025-12-24',
            datePreparation: '2025-12-22',
            dateExpedition: null,
            rue: '25 Rue de la République',
            ville: 'Lyon',
            codePostal: '69002',
            etatTechnique: 'Terminé',
            goPrepa: true,
            modeSimulation: false,
            reservedQty: 25,
            resteALivrer: 25,
            processedAt: '2025-12-21',
            cloture: false
        },
        {
            id: 'rec_cmd_003',
            idCommande: 'CMD-2025-0003',
            produitId: 'rec_prod_002',
            clientId: 'rec_cli_003',
            depotSourceId: 'rec_dep_001',
            quantite: 50,
            quantitePreparee: 0,
            quantiteExpediee: 0,
            etat: 'Stock PARTIEL',
            priorite: 'Haute',
            statutLogistique: 'À préparer',
            dateLivraisonSouhaitee: '2025-12-26',
            datePreparation: null,
            dateExpedition: null,
            rue: '8 Place Castellane',
            ville: 'Marseille',
            codePostal: '13006',
            etatTechnique: 'À traiter',
            goPrepa: false,
            modeSimulation: false,
            reservedQty: 25,
            resteALivrer: 50,
            processedAt: null,
            raisonBlocage: 'Stock insuffisant - 25 unités disponibles',
            cloture: false
        },
        {
            id: 'rec_cmd_004',
            idCommande: 'CMD-2025-0004',
            produitId: 'rec_prod_007',
            clientId: 'rec_cli_004',
            depotSourceId: 'rec_dep_001',
            quantite: 15,
            quantitePreparee: 15,
            quantiteExpediee: 15,
            etat: 'Stock OK',
            priorite: 'Basse',
            statutLogistique: 'Expédiée',
            dateLivraisonSouhaitee: '2025-12-22',
            datePreparation: '2025-12-20',
            dateExpedition: '2025-12-21',
            rue: '45 Rue Faidherbe',
            ville: 'Lille',
            codePostal: '59000',
            etatTechnique: 'Terminé',
            goPrepa: true,
            modeSimulation: false,
            reservedQty: 15,
            resteALivrer: 0,
            processedAt: '2025-12-19',
            cloture: true
        },
        {
            id: 'rec_cmd_005',
            idCommande: 'CMD-2025-0005',
            produitId: 'rec_prod_006',
            clientId: 'rec_cli_005',
            depotSourceId: 'rec_dep_001',
            quantite: 30,
            quantitePreparee: 0,
            quantiteExpediee: 0,
            etat: 'À vérifier',
            priorite: 'Moyenne',
            statutLogistique: 'À préparer',
            dateLivraisonSouhaitee: '2025-12-28',
            datePreparation: null,
            dateExpedition: null,
            rue: '12 Quai des Chartrons',
            ville: 'Bordeaux',
            codePostal: '33000',
            etatTechnique: 'À traiter',
            goPrepa: false,
            modeSimulation: false,
            reservedQty: 0,
            resteALivrer: 30,
            processedAt: null,
            cloture: false
        },
        {
            id: 'rec_cmd_006',
            idCommande: 'CMD-2025-0006',
            produitId: 'rec_prod_004',
            clientId: 'rec_cli_001',
            depotSourceId: 'rec_dep_001',
            quantite: 20,
            quantitePreparee: 15,
            quantiteExpediee: 15,
            etat: 'Stock PARTIEL',
            priorite: 'Haute',
            statutLogistique: 'Partiellement expédiée',
            dateLivraisonSouhaitee: '2025-12-23',
            datePreparation: '2025-12-22',
            dateExpedition: '2025-12-22',
            rue: '100 Avenue des Champs-Élysées',
            ville: 'Paris',
            codePostal: '75008',
            etatTechnique: 'Terminé',
            goPrepa: true,
            modeSimulation: false,
            reservedQty: 15,
            resteALivrer: 5,
            processedAt: '2025-12-22',
            commentaireTechnique: 'Stock insuffisant, expédition partielle effectuée',
            cloture: false
        },
        {
            id: 'rec_cmd_007',
            idCommande: 'CMD-2025-0007',
            produitId: 'rec_prod_011',
            clientId: 'rec_cli_002',
            depotSourceId: 'rec_dep_004',
            quantite: 100,
            quantitePreparee: 0,
            quantiteExpediee: 0,
            etat: 'Stock KO',
            priorite: 'Basse',
            statutLogistique: 'À préparer',
            dateLivraisonSouhaitee: '2025-12-30',
            datePreparation: null,
            dateExpedition: null,
            rue: '25 Rue de la République',
            ville: 'Lyon',
            codePostal: '69002',
            etatTechnique: 'Erreur',
            goPrepa: false,
            modeSimulation: false,
            reservedQty: 0,
            resteALivrer: 100,
            processedAt: null,
            raisonBlocage: 'Rupture de stock - 0 disponible',
            cloture: false
        },
        {
            id: 'rec_cmd_008',
            idCommande: 'CMD-2025-0008',
            produitId: 'rec_prod_009',
            clientId: 'rec_cli_003',
            depotSourceId: 'rec_dep_001',
            quantite: 200,
            quantitePreparee: 200,
            quantiteExpediee: 0,
            etat: 'Stock OK',
            priorite: 'Moyenne',
            statutLogistique: 'Préparée',
            dateLivraisonSouhaitee: '2025-12-25',
            datePreparation: '2025-12-23',
            dateExpedition: null,
            rue: '8 Place Castellane',
            ville: 'Marseille',
            codePostal: '13006',
            etatTechnique: 'Terminé',
            goPrepa: true,
            modeSimulation: false,
            reservedQty: 200,
            resteALivrer: 200,
            processedAt: '2025-12-22',
            cloture: false
        },
    ],

    // =========================================================
    // Table: Réservations
    // =========================================================
    reservations: [
        { id: 'rec_res_001', commandeId: 'rec_cmd_001', produitId: 'rec_prod_001', depotId: 'rec_dep_001', quantiteReservee: 10, statut: 'Consommée', quantiteDispoMoment: 55, modeSimulation: false, horodatage: '2025-12-17T10:30:00', reason: null },
        { id: 'rec_res_002', commandeId: 'rec_cmd_002', produitId: 'rec_prod_003', depotId: 'rec_dep_002', quantiteReservee: 25, statut: 'OK', quantiteDispoMoment: 175, modeSimulation: false, horodatage: '2025-12-20T14:15:00', reason: null },
        { id: 'rec_res_003', commandeId: 'rec_cmd_003', produitId: 'rec_prod_002', depotId: 'rec_dep_001', quantiteReservee: 25, statut: 'PARTIEL', quantiteDispoMoment: 120, modeSimulation: false, horodatage: '2025-12-21T09:00:00', reason: 'Quantité demandée: 50, disponible: 25' },
        { id: 'rec_res_004', commandeId: 'rec_cmd_004', produitId: 'rec_prod_007', depotId: 'rec_dep_001', quantiteReservee: 15, statut: 'Consommée', quantiteDispoMoment: 90, modeSimulation: false, horodatage: '2025-12-18T11:45:00', reason: null },
        { id: 'rec_res_005', commandeId: 'rec_cmd_006', produitId: 'rec_prod_004', depotId: 'rec_dep_001', quantiteReservee: 15, statut: 'Consommée', quantiteDispoMoment: 60, modeSimulation: false, horodatage: '2025-12-21T16:30:00', reason: 'Réservation partielle - 15/20' },
        { id: 'rec_res_006', commandeId: 'rec_cmd_008', produitId: 'rec_prod_009', depotId: 'rec_dep_001', quantiteReservee: 200, statut: 'OK', quantiteDispoMoment: 550, modeSimulation: false, horodatage: '2025-12-22T08:00:00', reason: null },
        { id: 'rec_res_007', commandeId: 'rec_cmd_005', produitId: 'rec_prod_006', depotId: 'rec_dep_001', quantiteReservee: 30, statut: 'OK', quantiteDispoMoment: 180, modeSimulation: true, scenario: 'Test allocation', horodatage: '2025-12-22T10:00:00', reason: 'Simulation mode - non comptabilisé' },
    ],

    // =========================================================
    // Table: Mouvements internes
    // =========================================================
    mouvements: [
        {
            id: 'rec_mvt_001',
            idMouvement: 'MVT-2025-0001',
            dateMouvement: '2025-12-20',
            produitId: 'rec_prod_007',
            depotSourceId: 'rec_dep_001',
            depotDestinationId: 'rec_dep_003',
            quantite: 20,
            quantiteReellementDeplacee: 20,
            codeEmplacementSource: 'A06-R06-03',
            codeEmplacementDestination: 'C02-R02-02',
            statutMouvement: 'Effectué',
            commentaire: 'Transfert pour rééquilibrage stock',
            effectuePar: 'Jean Dupont',
            etatTechnique: 'Terminé',
            runId: 'exec_mvt_001'
        },
        {
            id: 'rec_mvt_002',
            idMouvement: 'MVT-2025-0002',
            dateMouvement: '2025-12-21',
            produitId: 'rec_prod_003',
            depotSourceId: 'rec_dep_001',
            depotDestinationId: 'rec_dep_002',
            quantite: 50,
            quantiteReellementDeplacee: 50,
            codeEmplacementSource: 'A03-R03-01',
            codeEmplacementDestination: 'B01-R01-02',
            statutMouvement: 'Effectué',
            commentaire: 'Approvisionnement Lyon',
            effectuePar: 'Marie Martin',
            etatTechnique: 'Terminé',
            runId: 'exec_mvt_002'
        },
        {
            id: 'rec_mvt_003',
            idMouvement: 'MVT-2025-0003',
            dateMouvement: '2025-12-22',
            produitId: 'rec_prod_011',
            depotSourceId: 'rec_dep_004',
            depotDestinationId: 'rec_dep_001',
            quantite: 100,
            quantiteReellementDeplacee: null,
            codeEmplacementSource: 'D01-R01-02',
            codeEmplacementDestination: 'A10-R10-01',
            statutMouvement: 'À traiter',
            commentaire: 'Demande urgente Paris',
            effectuePar: 'Pierre Bernard',
            etatTechnique: 'À traiter',
            runId: null
        },
        {
            id: 'rec_mvt_004',
            idMouvement: 'MVT-2025-0004',
            dateMouvement: '2025-12-22',
            produitId: 'rec_prod_002',
            depotSourceId: 'rec_dep_003',
            depotDestinationId: 'rec_dep_001',
            quantite: 30,
            quantiteReellementDeplacee: null,
            codeEmplacementSource: 'C01-R01-01',
            codeEmplacementDestination: 'A02-R02-03',
            statutMouvement: 'Erreur',
            commentaire: null,
            effectuePar: 'Sophie Leroy',
            etatTechnique: 'Erreur',
            erreurDetail: 'Stock source insuffisant',
            runId: 'exec_mvt_004'
        },
    ],

    // =========================================================
    // Table: Sorties clients
    // =========================================================
    sorties: [
        {
            id: 'rec_sor_001',
            idSortie: 'SOR-2025-0001',
            commandeId: 'rec_cmd_001',
            produitId: 'rec_prod_001',
            depotSourceId: 'rec_dep_001',
            codeEmplacementSource: 'A01-R01-02',
            quantitePrevue: 10,
            quantiteReellementSortie: 10,
            statutSortie: 'Expédiée',
            commentaire: null,
            etatTechnique: 'Terminé',
            decrementationOK: true,
            runId: 'exec_sor_001'
        },
        {
            id: 'rec_sor_002',
            idSortie: 'SOR-2025-0002',
            commandeId: 'rec_cmd_004',
            produitId: 'rec_prod_007',
            depotSourceId: 'rec_dep_001',
            codeEmplacementSource: 'A06-R06-03',
            quantitePrevue: 15,
            quantiteReellementSortie: 15,
            statutSortie: 'Expédiée',
            commentaire: null,
            etatTechnique: 'Terminé',
            decrementationOK: true,
            runId: 'exec_sor_002'
        },
        {
            id: 'rec_sor_003',
            idSortie: 'SOR-2025-0003',
            commandeId: 'rec_cmd_002',
            produitId: 'rec_prod_003',
            depotSourceId: 'rec_dep_002',
            codeEmplacementSource: 'B01-R01-02',
            quantitePrevue: 25,
            quantiteReellementSortie: 25,
            statutSortie: 'Préparée',
            commentaire: 'Prêt pour expédition demain',
            etatTechnique: 'Terminé',
            decrementationOK: true,
            runId: 'exec_sor_003'
        },
        {
            id: 'rec_sor_004',
            idSortie: 'SOR-2025-0004',
            commandeId: 'rec_cmd_006',
            produitId: 'rec_prod_004',
            depotSourceId: 'rec_dep_001',
            codeEmplacementSource: 'A04-R04-02',
            quantitePrevue: 20,
            quantiteReellementSortie: 15,
            statutSortie: 'Partielle',
            commentaire: 'Stock insuffisant, sortie partielle',
            etatTechnique: 'Terminé',
            decrementationOK: true,
            runId: 'exec_sor_004'
        },
        {
            id: 'rec_sor_005',
            idSortie: 'SOR-2025-0005',
            commandeId: 'rec_cmd_008',
            produitId: 'rec_prod_009',
            depotSourceId: 'rec_dep_001',
            codeEmplacementSource: 'A08-R08-01',
            quantitePrevue: 200,
            quantiteReellementSortie: null,
            statutSortie: 'En préparation',
            commentaire: null,
            etatTechnique: 'En traitement',
            decrementationOK: false,
            runId: 'exec_sor_005'
        },
    ],

    // =========================================================
    // Table: Réceptions fournisseurs
    // =========================================================
    receptions: [
        {
            id: 'rec_rec_001',
            idReception: 1,
            fournisseur: 'TechSupply International',
            bonCommande: 'BC-2025-1250',
            produitId: 'rec_prod_001',
            depotDestinationId: 'rec_dep_001',
            quantiteAttendue: 50,
            quantiteRecue: 50,
            dateReception: '2025-12-18',
            statutReception: 'Réceptionnée',
            commentaire: 'Livraison complète',
            etatTechnique: 'Terminé',
            runId: 'exec_rec_001'
        },
        {
            id: 'rec_rec_002',
            idReception: 2,
            fournisseur: 'ElectroComponents SARL',
            bonCommande: 'BC-2025-1255',
            produitId: 'rec_prod_008',
            depotDestinationId: 'rec_dep_001',
            quantiteAttendue: 100,
            quantiteRecue: 95,
            dateReception: '2025-12-20',
            statutReception: 'Partielle',
            commentaire: '5 unités endommagées, retour fournisseur',
            etatTechnique: 'Terminé',
            runId: 'exec_rec_002'
        },
        {
            id: 'rec_rec_003',
            idReception: 3,
            fournisseur: 'CableWorld France',
            bonCommande: 'BC-2025-1260',
            produitId: 'rec_prod_009',
            depotDestinationId: 'rec_dep_001',
            quantiteAttendue: 500,
            quantiteRecue: 500,
            dateReception: '2025-12-21',
            statutReception: 'Réceptionnée',
            commentaire: null,
            etatTechnique: 'Terminé',
            runId: 'exec_rec_003'
        },
        {
            id: 'rec_rec_004',
            idReception: 4,
            fournisseur: 'StoragePro EU',
            bonCommande: 'BC-2025-1265',
            produitId: 'rec_prod_007',
            depotDestinationId: 'rec_dep_002',
            quantiteAttendue: 80,
            quantiteRecue: null,
            dateReception: '2025-12-24',
            statutReception: 'À réceptionner',
            commentaire: 'Livraison prévue mardi matin',
            etatTechnique: 'À traiter',
            runId: null
        },
        {
            id: 'rec_rec_005',
            idReception: 5,
            fournisseur: 'PowerTech Solutions',
            bonCommande: 'BC-2025-1270',
            produitId: 'rec_prod_012',
            depotDestinationId: 'rec_dep_001',
            quantiteAttendue: 200,
            quantiteRecue: 200,
            dateReception: '2025-12-22',
            statutReception: 'Réceptionnée',
            commentaire: null,
            etatTechnique: 'Terminé',
            runId: 'exec_rec_005'
        },
    ],

    // =========================================================
    // Table: Inventaires
    // =========================================================
    inventaires: [
        {
            id: 'rec_inv_001',
            idInventaire: 1,
            produitId: 'rec_prod_001',
            depotId: 'rec_dep_001',
            quantiteTheorique: 48,
            quantiteComptee: 45,
            ecart: -3,
            ecartPourcent: -6.3,
            dateComptage: '2025-12-15',
            compteur: 'Marie Martin',
            statut: 'Validé',
            commentaire: 'Écart identifié, possibles erreurs de picking',
            ajustementApplique: true,
            etatTechnique: 'Terminé',
            runId: 'exec_inv_001'
        },
        {
            id: 'rec_inv_002',
            idInventaire: 2,
            produitId: 'rec_prod_003',
            depotId: 'rec_dep_001',
            quantiteTheorique: 200,
            quantiteComptee: 200,
            ecart: 0,
            ecartPourcent: 0,
            dateComptage: '2025-12-16',
            compteur: 'Jean Dupont',
            statut: 'Validé',
            commentaire: 'Stock conforme',
            ajustementApplique: false,
            etatTechnique: 'Terminé',
            runId: 'exec_inv_002'
        },
        {
            id: 'rec_inv_003',
            idInventaire: 3,
            produitId: 'rec_prod_005',
            depotId: 'rec_dep_002',
            quantiteTheorique: 38,
            quantiteComptee: 40,
            ecart: 2,
            ecartPourcent: 5.3,
            dateComptage: '2025-12-19',
            compteur: 'Sophie Leroy',
            statut: 'Validé',
            commentaire: 'Surplus trouvé - vérifier réceptions',
            ajustementApplique: true,
            etatTechnique: 'Terminé',
            runId: 'exec_inv_003'
        },
        {
            id: 'rec_inv_004',
            idInventaire: 4,
            produitId: 'rec_prod_006',
            depotId: 'rec_dep_001',
            quantiteTheorique: 180,
            quantiteComptee: null,
            ecart: null,
            ecartPourcent: null,
            dateComptage: '2025-12-23',
            compteur: 'Pierre Bernard',
            statut: 'À compter',
            commentaire: null,
            ajustementApplique: false,
            etatTechnique: 'À traiter',
            runId: null
        },
        {
            id: 'rec_inv_005',
            idInventaire: 5,
            produitId: 'rec_prod_011',
            depotId: 'rec_dep_004',
            quantiteTheorique: 220,
            quantiteComptee: 218,
            ecart: -2,
            ecartPourcent: -0.9,
            dateComptage: '2025-12-22',
            compteur: 'Marie Martin',
            statut: 'Compté',
            commentaire: 'En attente validation responsable',
            ajustementApplique: false,
            etatTechnique: 'À traiter',
            runId: null
        },
    ],

    // =========================================================
    // Table: Retours clients
    // =========================================================
    retours: [
        {
            id: 'rec_ret_001',
            idRetour: 'RET-1',
            commandeId: 'rec_cmd_001',
            produitId: 'rec_prod_001',
            depotDestinationId: 'rec_dep_001',
            quantiteRetournee: 2,
            motif: 'Défaut',
            commentaire: 'Pixels morts sur 2 écrans',
            dateRetour: '2025-12-21',
            statut: 'Réintégré',
            etatTechnique: 'Terminé',
            runId: 'exec_ret_001'
        },
        {
            id: 'rec_ret_002',
            idRetour: 'RET-2',
            commandeId: 'rec_cmd_004',
            produitId: 'rec_prod_007',
            depotDestinationId: 'rec_dep_001',
            quantiteRetournee: 3,
            motif: 'Erreur livraison',
            commentaire: 'Client a commandé le mauvais modèle',
            dateRetour: '2025-12-22',
            statut: 'Validé',
            etatTechnique: 'À traiter',
            runId: null
        },
        {
            id: 'rec_ret_003',
            idRetour: 'RET-3',
            commandeId: null,
            produitId: 'rec_prod_002',
            depotDestinationId: 'rec_dep_001',
            quantiteRetournee: 5,
            motif: 'Rétractation',
            commentaire: 'Rétractation dans les 14 jours',
            dateRetour: '2025-12-20',
            statut: 'À valider',
            etatTechnique: 'À traiter',
            runId: null
        },
    ],

    // =========================================================
    // Table: Ajustements stock
    // =========================================================
    ajustements: [
        {
            id: 'rec_adj_001',
            idAjustement: 1,
            depotId: 'rec_dep_001',
            produitId: 'rec_prod_001',
            codeEmplacement: 'A01-R01-02',
            ancienneQuantite: 48,
            nouvelleQuantite: 45,
            ecart: -3,
            raison: 'Régularisation suite inventaire - écart de picking identifié',
            faitPar: 'Marie Martin',
            dateCreation: '2025-12-15',
            etatTechnique: 'Terminé',
            runId: 'exec_adj_001'
        },
        {
            id: 'rec_adj_002',
            idAjustement: 2,
            depotId: 'rec_dep_002',
            produitId: 'rec_prod_005',
            codeEmplacement: 'B03-R03-01',
            ancienneQuantite: 38,
            nouvelleQuantite: 40,
            ecart: 2,
            raison: 'Régularisation inventaire - surplus trouvé',
            faitPar: 'Sophie Leroy',
            dateCreation: '2025-12-19',
            etatTechnique: 'Terminé',
            runId: 'exec_adj_002'
        },
        {
            id: 'rec_adj_003',
            idAjustement: 3,
            depotId: 'rec_dep_001',
            produitId: 'rec_prod_012',
            codeEmplacement: 'A09-R09-01',
            ancienneQuantite: 130,
            nouvelleQuantite: 150,
            ecart: 20,
            raison: 'Correction suite à réception non enregistrée',
            faitPar: 'Jean Dupont',
            dateCreation: '2025-12-21',
            etatTechnique: 'Terminé',
            runId: 'exec_adj_003'
        },
        {
            id: 'rec_adj_004',
            idAjustement: 4,
            depotId: 'rec_dep_003',
            produitId: 'rec_prod_002',
            codeEmplacement: 'C01-R01-01',
            ancienneQuantite: 85,
            nouvelleQuantite: 80,
            ecart: -5,
            raison: 'Produits endommagés - mise au rebut',
            faitPar: 'Pierre Bernard',
            dateCreation: '2025-12-22',
            etatTechnique: 'À traiter',
            runId: null
        },
    ],

    // =========================================================
    // Table: Historique mouvements internes
    // =========================================================
    historique: [
        {
            id: 'rec_his_001',
            idHistorique: 'HIST-2025-0001',
            dateMouvement: '2025-12-20',
            produitId: 'rec_prod_007',
            depotSourceId: 'rec_dep_001',
            depotDestinationId: 'rec_dep_003',
            quantite: 20,
            codeEmplacementSource: 'A06-R06-03',
            codeEmplacementDestination: 'C02-R02-02',
            typeMouvement: 'Interne',
            statutFinal: 'OK',
            commentaire: 'Transfert pour rééquilibrage stock',
            effectuePar: 'Jean Dupont',
            dateArchivage: '2025-12-20',
            mouvementOrigineId: 'rec_mvt_001',
            runId: 'exec_mvt_001'
        },
        {
            id: 'rec_his_002',
            idHistorique: 'HIST-2025-0002',
            dateMouvement: '2025-12-19',
            produitId: 'rec_prod_001',
            depotSourceId: 'rec_dep_001',
            depotDestinationId: null,
            quantite: 10,
            codeEmplacementSource: 'A01-R01-02',
            codeEmplacementDestination: null,
            typeMouvement: 'Sortie client',
            statutFinal: 'OK',
            commentaire: 'Expédition CMD-2025-0001',
            effectuePar: 'Système',
            dateArchivage: '2025-12-19',
            sortieClientId: 'rec_sor_001',
            runId: 'exec_sor_001'
        },
        {
            id: 'rec_his_003',
            idHistorique: 'HIST-2025-0003',
            dateMouvement: '2025-12-18',
            produitId: 'rec_prod_001',
            depotSourceId: null,
            depotDestinationId: 'rec_dep_001',
            quantite: 50,
            codeEmplacementSource: null,
            codeEmplacementDestination: 'A01-R01-02',
            typeMouvement: 'Entrée fournisseur',
            statutFinal: 'OK',
            commentaire: 'Réception BC-2025-1250',
            effectuePar: 'Système',
            dateArchivage: '2025-12-18',
            receptionId: 'rec_rec_001',
            runId: 'exec_rec_001'
        },
        {
            id: 'rec_his_004',
            idHistorique: 'HIST-2025-0004',
            dateMouvement: '2025-12-15',
            produitId: 'rec_prod_001',
            depotSourceId: 'rec_dep_001',
            depotDestinationId: 'rec_dep_001',
            quantite: 3,
            codeEmplacementSource: 'A01-R01-02',
            codeEmplacementDestination: 'A01-R01-02',
            typeMouvement: 'Inventaire',
            statutFinal: 'OK',
            commentaire: 'Ajustement inventaire - écart picking',
            effectuePar: 'Marie Martin',
            dateArchivage: '2025-12-15',
            inventaireId: 'rec_inv_001',
            runId: 'exec_inv_001'
        },
        {
            id: 'rec_his_005',
            idHistorique: 'HIST-2025-0005',
            dateMouvement: '2025-12-21',
            produitId: 'rec_prod_007',
            depotSourceId: 'rec_dep_001',
            depotDestinationId: null,
            quantite: 15,
            codeEmplacementSource: 'A06-R06-03',
            codeEmplacementDestination: null,
            typeMouvement: 'Sortie client',
            statutFinal: 'OK',
            commentaire: 'Expédition CMD-2025-0004',
            effectuePar: 'Système',
            dateArchivage: '2025-12-21',
            sortieClientId: 'rec_sor_002',
            runId: 'exec_sor_002'
        },
        {
            id: 'rec_his_006',
            idHistorique: 'HIST-2025-0006',
            dateMouvement: '2025-12-21',
            produitId: 'rec_prod_001',
            depotSourceId: null,
            depotDestinationId: 'rec_dep_001',
            quantite: 2,
            codeEmplacementSource: null,
            codeEmplacementDestination: 'A01-R01-02',
            typeMouvement: 'Retour client',
            statutFinal: 'OK',
            commentaire: 'Retour RET-1 - Pixels morts',
            effectuePar: 'Système',
            dateArchivage: '2025-12-21',
            retourClientId: 'rec_ret_001',
            runId: 'exec_ret_001'
        },
        {
            id: 'rec_his_007',
            idHistorique: 'HIST-2025-0007',
            dateMouvement: '2025-12-21',
            produitId: 'rec_prod_003',
            depotSourceId: 'rec_dep_001',
            depotDestinationId: 'rec_dep_002',
            quantite: 50,
            codeEmplacementSource: 'A03-R03-01',
            codeEmplacementDestination: 'B01-R01-02',
            typeMouvement: 'Interne',
            statutFinal: 'OK',
            commentaire: 'Approvisionnement Lyon',
            effectuePar: 'Marie Martin',
            dateArchivage: '2025-12-21',
            mouvementOrigineId: 'rec_mvt_002',
            runId: 'exec_mvt_002'
        },
    ],

    // =========================================================
    // Table: Journal Imports Stock
    // =========================================================
    journal: [
        {
            id: 'rec_jnl_001',
            nomFichier: 'stock_export_20251222_080000.csv',
            runId: 'exec_import_001',
            dateImport: '2025-12-22T08:05:32',
            nombreLignesTraitees: 156,
            nombreErreurs: 0,
            dureeExecution: 12,
            statut: '✅ Succès',
            details: '156 lignes traitées, 48 produits mis à jour, 3 nouveaux emplacements créés',
            detailsErreurs: null
        },
        {
            id: 'rec_jnl_002',
            nomFichier: 'stock_export_20251221_200000.csv',
            runId: 'exec_import_002',
            dateImport: '2025-12-21T20:03:15',
            nombreLignesTraitees: 142,
            nombreErreurs: 2,
            dureeExecution: 15,
            statut: '⚠️ Erreurs',
            details: '142 lignes traitées, 45 produits mis à jour',
            detailsErreurs: 'Ligne 78: SKU inconnu "ELEC-XXX-001"\nLigne 103: Dépôt "Nantes" non trouvé'
        },
        {
            id: 'rec_jnl_003',
            nomFichier: 'Copilote logistique',
            runId: 'exec_copilote_001',
            dateImport: '2025-12-22T08:20:00',
            nombreLignesTraitees: 8,
            nombreErreurs: 1,
            dureeExecution: 8,
            statut: '⚠️ Erreurs',
            details: '8 commandes traitées: 5 OK, 2 PARTIEL, 1 KO',
            detailsErreurs: 'CMD-2025-0007: Rupture de stock produit ELEC-BAT-20K'
        },
        {
            id: 'rec_jnl_004',
            nomFichier: 'stock_export_20251221_080000.csv',
            runId: 'exec_import_003',
            dateImport: '2025-12-21T08:02:45',
            nombreLignesTraitees: 148,
            nombreErreurs: 0,
            dureeExecution: 11,
            statut: '✅ Succès',
            details: '148 lignes traitées, 52 produits mis à jour',
            detailsErreurs: null
        },
        {
            id: 'rec_jnl_005',
            nomFichier: 'Retours Clients',
            runId: 'exec_retours_001',
            dateImport: '2025-12-21T16:00:00',
            nombreLignesTraitees: 1,
            nombreErreurs: 0,
            dureeExecution: 3,
            statut: '✅ Succès',
            details: '1 retour traité et réintégré en stock',
            detailsErreurs: null
        },
    ],
};

// =========================================================
// Helper functions to resolve relations
// =========================================================

const DataHelpers = {
    getProduit(id) {
        return WMSData.produits.find(p => p.id === id);
    },

    getDepot(id) {
        return WMSData.depots.find(d => d.id === id);
    },

    getClient(id) {
        return WMSData.clients.find(c => c.id === id);
    },

    getCommande(id) {
        return WMSData.commandes.find(c => c.id === id);
    },

    // Get stock with resolved relations
    getStockEnriched() {
        return WMSData.stock.map(s => ({
            ...s,
            produit: this.getProduit(s.produitId),
            depot: this.getDepot(s.depotId),
            disponibleNum: Math.max(s.quantiteDisponible - s.quantiteReservee, 0)
        }));
    },

    // Get commandes with resolved relations
    getCommandesEnriched() {
        return WMSData.commandes.map(c => ({
            ...c,
            produit: this.getProduit(c.produitId),
            client: this.getClient(c.clientId),
            depotSource: this.getDepot(c.depotSourceId)
        }));
    },

    // Get reservations with resolved relations
    getReservationsEnriched() {
        return WMSData.reservations.map(r => ({
            ...r,
            commande: this.getCommande(r.commandeId),
            produit: this.getProduit(r.produitId),
            depot: this.getDepot(r.depotId)
        }));
    },

    // Get mouvements with resolved relations
    getMouvementsEnriched() {
        return WMSData.mouvements.map(m => ({
            ...m,
            produit: this.getProduit(m.produitId),
            depotSource: this.getDepot(m.depotSourceId),
            depotDestination: this.getDepot(m.depotDestinationId)
        }));
    },

    // Get sorties with resolved relations
    getSortiesEnriched() {
        return WMSData.sorties.map(s => ({
            ...s,
            commande: this.getCommande(s.commandeId),
            produit: this.getProduit(s.produitId),
            depotSource: this.getDepot(s.depotSourceId)
        }));
    },

    // Get receptions with resolved relations
    getReceptionsEnriched() {
        return WMSData.receptions.map(r => ({
            ...r,
            produit: this.getProduit(r.produitId),
            depotDestination: this.getDepot(r.depotDestinationId)
        }));
    },

    // Get inventaires with resolved relations
    getInventairesEnriched() {
        return WMSData.inventaires.map(i => ({
            ...i,
            produit: this.getProduit(i.produitId),
            depot: this.getDepot(i.depotId)
        }));
    },

    // Get retours with resolved relations
    getRetoursEnriched() {
        return WMSData.retours.map(r => ({
            ...r,
            commande: r.commandeId ? this.getCommande(r.commandeId) : null,
            produit: this.getProduit(r.produitId),
            depotDestination: this.getDepot(r.depotDestinationId)
        }));
    },

    // Get ajustements with resolved relations
    getAjustementsEnriched() {
        return WMSData.ajustements.map(a => ({
            ...a,
            produit: this.getProduit(a.produitId),
            depot: this.getDepot(a.depotId)
        }));
    },

    // Get historique with resolved relations
    getHistoriqueEnriched() {
        return WMSData.historique.map(h => ({
            ...h,
            produit: this.getProduit(h.produitId),
            depotSource: h.depotSourceId ? this.getDepot(h.depotSourceId) : null,
            depotDestination: h.depotDestinationId ? this.getDepot(h.depotDestinationId) : null
        }));
    },

    // Dashboard stats
    getDashboardStats() {
        const commandes = WMSData.commandes;
        const stock = WMSData.stock;

        return {
            commandesEnCours: commandes.filter(c => !c.cloture).length,
            commandesUrgentes: commandes.filter(c => c.priorite === 'Haute' && !c.cloture).length,
            stockTotal: stock.reduce((sum, s) => sum + s.quantiteDisponible, 0),
            stockReserve: stock.reduce((sum, s) => sum + s.quantiteReservee, 0),
            alertesStock: stock.filter(s => s.quantiteDisponible - s.quantiteReservee < 10).length,
            mouvementsEnAttente: WMSData.mouvements.filter(m => m.etatTechnique === 'À traiter').length,
            receptionsEnAttente: WMSData.receptions.filter(r => r.statutReception === 'À réceptionner').length,
            retoursAValider: WMSData.retours.filter(r => r.statut === 'À valider').length,
        };
    }
};
