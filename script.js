class PlanningApp {
    constructor() {
        this.groups = [];
        this.currentGroup = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadExcelData();
    }

    setupEventListeners() {
        // Fermer le planning avec la touche Échap
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closePlanning();
            }
        });

        // Fermer le planning en cliquant en dehors
        const planningModal = document.getElementById('planning-modal');
        if (planningModal) {
            planningModal.addEventListener('click', (e) => {
                if (e.target === planningModal) {
                    this.closePlanning();
                }
            });
        }
    }

    // Charge les données depuis le fichier Excel
    async loadExcelData() {
        try {
            console.log('Tentative de chargement du fichier S8.xlsx');
            
            // Essayer de charger le fichier Excel
            const response = await fetch('S8.xlsx');
            if (!response.ok) {
                throw new Error(`Fichier non trouvé: ${response.status}`);
            }
            
            const arrayBuffer = await response.arrayBuffer();
            const workbook = XLSX.read(arrayBuffer, {type: 'array'});
            
            console.log('Classeur Excel chargé:', workbook);
            
            // Parser les données
            const groups = this.parseExcelData(workbook);
            
            if (groups && groups.length > 0) {
                this.groups = groups;
                this.displayGroups();
                this.updateWeekInfo();
                console.log('Données chargées avec succès:', groups);
            } else {
                console.log('Aucun groupe trouvé, chargement des données d\'exemple');
                this.loadSampleData();
            }
        } catch (error) {
            console.error('Erreur lors du chargement du fichier Excel:', error);
            this.showError('Impossible de charger le fichier de planning');
            // Charger les données d\'exemple en cas d\'erreur
            this.loadSampleData();
        }
    }

    // Parse les données Excel en format utilisable
    parseExcelData(workbook) {
        try {
            const groups = [];
            
            // Parcourir chaque feuille du classeur
            workbook.SheetNames.forEach(sheetName => {
                const worksheet = workbook.Sheets[sheetName];
                console.log(`Traitement de la feuille: ${sheetName}`);
                
                // Convertir la feuille en JSON avec des options pour mieux gérer les données
                const jsonData = XLSX.utils.sheet_to_json(worksheet, {header: 1, defval: ''});
                console.log('Données brutes de la feuille:', jsonData);
                
                if (jsonData.length < 5) {
                    console.log('Feuille trop courte, ignorée');
                    return;
                }
                
                // Extraire le nom du groupe (cellule A2 - index 1, column 0)
                let groupName = sheetName; // Par défaut, utiliser le nom de la feuille
                if (jsonData[1] && jsonData[1][0]) {
                    groupName = jsonData[1][0].toString().trim();
                }
                
                // Extraire les informations de la semaine (cellule A3 - index 2, column 0)
                let weekInfo = 'Semaine en cours';
                if (jsonData[2] && jsonData[2][0]) {
                    weekInfo = jsonData[2][0].toString().trim();
                }
                
                // Identifier les jours et leurs positions
                const daysData = [];
                
                // Parcourir les lignes pour trouver les jours (colonne A)
                for (let row = 4; row < Math.min(200, jsonData.length); row++) {
                    const cellValue = jsonData[row] ? jsonData[row][0] : '';
                    if (cellValue && typeof cellValue === 'string') {
                        const cleanValue = cellValue.toString().trim();
                        // Vérifier si c'est un jour de la semaine
                        if (cleanValue.includes('Lundi') || cleanValue.includes('Mardi') || 
                            cleanValue.includes('Mercredi') || cleanValue.includes('Jeudi') || 
                            cleanValue.includes('Vendredi')) {
                            daysData.push({
                                name: cleanValue.split(' ')[0], // Extraire seulement le nom du jour
                                fullName: cleanValue,
                                rowIndex: row
                            });
                        }
                    }
                }
                
                console.log('Jours identifiés:', daysData);
                
                // Identifier les créneaux horaires (ligne 4 - index 3)
                const timeHeaders = jsonData[3] || [];
                const timeSlots = [];
                
                // Parcourir les colonnes pour trouver les créneaux horaires
                for (let col = 1; col < timeHeaders.length; col++) {
                    const timeValue = timeHeaders[col];
                    if (timeValue && typeof timeValue === 'string') {
                        const cleanTime = timeValue.toString().trim();
                        if (cleanTime.includes('h') || cleanTime.includes(':')) {
                            timeSlots.push({
                                columnIndex: col,
                                time: cleanTime
                            });
                        }
                    }
                }
                
                console.log('Créneaux horaires identifiés:', timeSlots);
                
                // Extraire les cours
                const courses = [];
                
                // Pour chaque jour identifié
                daysData.forEach(dayInfo => {
                    const dayRow = dayInfo.rowIndex;
                    
                    // Pour chaque créneau horaire
                    timeSlots.forEach(timeSlot => {
                        const colIndex = timeSlot.columnIndex;
                        const cellData = jsonData[dayRow] && jsonData[dayRow][colIndex] ? 
                                        jsonData[dayRow][colIndex] : '';
                        
                        if (!cellData || cellData.toString().trim() === '') return;
                        
                        const cleanCellData = cellData.toString().trim();
                        if (cleanCellData === '') return;
                        
                        // Parser les informations du cours
                        try {
                            // Remplacer les sauts de ligne par des espaces pour un traitement uniforme
                            const normalizedData = cleanCellData.replace(/\r\n|\r|\n/g, ' ').trim();
                            
                            // Essayer différents formats de parsing
                            let courseInfo = this.parseCourseData(normalizedData, timeSlot.time);
                            
                            if (courseInfo) {
                                courses.push({
                                    day: dayInfo.name,
                                    time: courseInfo.time,
                                    code: courseInfo.code,
                                    name: courseInfo.name,
                                    professor: courseInfo.professor,
                                    location: courseInfo.location,
                                    room: courseInfo.location,
                                    duration: '',
                                    type: '',
                                    equipment: ''
                                });
                            }
                        } catch (parseError) {
                            console.log('Erreur de parsing pour la cellule:', cleanCellData);
                        }
                    });
                });
                
                console.log('Cours extraits pour le groupe ' + groupName + ':', courses);
                
                // Créer un groupe seulement s'il y a des cours
                if (courses.length > 0) {
                    groups.push({
                        id: sheetName.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, ''),
                        name: groupName,
                        subtitle: weekInfo,
                        week: this.extractWeekNumber(weekInfo),
                        color: this.getGroupColor(groups.length),
                        courses: courses
                    });
                }
            });
            
            console.log('Tous les groupes extraits:', groups);
            return groups;
        } catch (error) {
            console.error('Erreur lors du parsing des données Excel:', error);
            return null;
        }
    }

    // Fonction utilitaire pour parser les données de cours
    parseCourseData(cellData, timeSlot) {
        // Nettoyer les données
        const cleanData = cellData.toString().trim();
        if (!cleanData) return null;
        
        // Essayer différents formats
        let time = timeSlot;
        let code = '';
        let name = '';
        let professor = '';
        let location = '';
        
        // Format 1: HHhMM-HHhMM CodeCours NomCours Professeur Lieu
        const timePattern1 = /^(\d{1,2}[h:]\d{2}-\d{1,2}[h:]\d{2})\s+(.+)$/;
        const match1 = cleanData.match(timePattern1);
        
        if (match1) {
            time = match1[1];
            const remaining = match1[2];
            const parts = remaining.split(/\s+/);
            
            if (parts.length >= 3) {
                // Extraire le code (premier mot)
                code = parts[0];
                // Le nom du cours est le reste jusqu'à l'avant-dernier mot
                name = parts.slice(1, parts.length - 2).join(' ');
                // L'avant-dernier mot est le professeur
                professor = parts[parts.length - 2];
                // Le dernier mot est la salle
                location = parts[parts.length - 1];
            } else if (parts.length === 2) {
                code = parts[0];
                name = parts[1];
            } else {
                name = parts.join(' ');
            }
        } else {
            // Format 2: CodeCours NomCours Professeur Lieu (sans horaire)
            const parts = cleanData.split(/\s+/);
            
            if (parts.length >= 4) {
                code = parts[0];
                name = parts.slice(1, parts.length - 2).join(' ');
                professor = parts[parts.length - 2];
                location = parts[parts.length - 1];
            } else if (parts.length >= 2) {
                code = parts[0];
                name = parts.slice(1).join(' ');
            } else {
                name = cleanData;
            }
        }
        
        // Nettoyer les valeurs
        code = code.trim();
        name = name.trim();
        professor = professor.trim();
        location = location.trim();
        
        // Si on n'a rien d'utile, retourner null
        if (!name && !code) return null;
        
        return {
            time: time,
            code: code,
            name: name,
            professor: professor,
            location: location
        };
    }

    // Extrait le numéro de semaine de l'information
    extractWeekNumber(weekInfo) {
        // Exemple: "Semaine 3 du 13/01/2025 au 19/01/2025" -> "S03"
        const match = weekInfo.match(/Semaine\s+(\d+)/i);
        if (match) {
            const weekNum = parseInt(match[1]);
            return `S${weekNum.toString().padStart(2, '0')}`;
        }
        return 'S00';
    }

    // Retourne une couleur pour le groupe
    getGroupColor(index) {
        const colors = [
            'var(--primary-600)',
            'var(--accent-purple)',
            'var(--accent-teal)',
            'var(--accent-orange)',
            'var(--accent-green)',
            'var(--accent-pink)'
        ];
        return colors[index % colors.length];
    }

    // Charge les données d'exemple enrichies
    async loadSampleData() {
        try {
            const sampleData = await this.loadEnhancedSampleExcelData();
            if (sampleData) {
                this.groups = sampleData;
                this.displayGroups();
                this.updateWeekInfo();
            }
        } catch (error) {
            console.error('Erreur lors du chargement des données:', error);
            this.showError('Erreur lors du chargement des données de planification');
        }
    }

    // Données d'exemple enrichies avec plus de détails
    async loadEnhancedSampleExcelData() {
        return [
            {
                id: 'usinage-usfq-041-24',
                name: 'Usinage USFQ 041-24 P&WM',
                subtitle: 'Semaine 4 du 20/01/2025 au 26/01/2025',
                week: 'S04',
                color: 'var(--primary-600)',
                courses: [
                    // Lundi
                    {
                        day: 'Lundi',
                        time: '08h30-10h00',
                        code: 'UCNP&W-101',
                        name: 'Introduction à l\'usinage',
                        professor: 'M. ALAMI Mustapha',
                        location: 'Atelier Charles Lindbergh, S14',
                        room: 'B727',
                        duration: '1h30',
                        type: 'Cours magistral',
                        equipment: 'Projecteur + Machines CNC'
                    },
                    {
                        day: 'Lundi',
                        time: '10h15-11h45',
                        code: 'UCNP&W-102',
                        name: 'Métrologie et contrôle qualité',
                        professor: 'Mme. BENALI Fatima',
                        location: 'Laboratoire Métrologie, S15',
                        room: 'B728',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Micromètres, pieds à coulisse'
                    },
                    {
                        day: 'Lundi',
                        time: '13h30-15h00',
                        code: 'UCNP&W-103',
                        name: 'Programmation CNC',
                        professor: 'M. SAIDI Ahmed',
                        location: 'Salle Informatique, S12',
                        room: 'B725',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Ordinateurs + Software Mastercam'
                    },
                    
                    // Mardi
                    {
                        day: 'Mardi',
                        time: '08h30-10h00',
                        code: 'UCNP&W-104',
                        name: 'Matériaux et alliages',
                        professor: 'Mme. TAZI Khadija',
                        location: 'Amphithéâtre A',
                        room: 'A101',
                        duration: '1h30',
                        type: 'Cours magistral',
                        equipment: 'Échantillons matériaux + Projecteur'
                    },
                    {
                        day: 'Mardi',
                        time: '10h15-12h15',
                        code: 'UCNP&W-105',
                        name: 'Usinage sur tours',
                        professor: 'M. BOUAZIZI Ali',
                        location: 'Atelier Usinage, S16',
                        room: 'B730',
                        duration: '2h00',
                        type: 'Travaux pratiques',
                        equipment: 'Tours numériques HAAS'
                    },
                    {
                        day: 'Mardi',
                        time: '13h30-15h30',
                        code: 'UCNP&W-106',
                        name: 'Fraisage et perçage',
                        professor: 'M. KETTANI Youssef',
                        location: 'Atelier Fraisage, S17',
                        room: 'B731',
                        duration: '2h00',
                        type: 'Travaux pratiques',
                        equipment: 'Centres d\'usinage DMG MORI'
                    },

                    // Mercredi
                    {
                        day: 'Mercredi',
                        time: '08h30-10h30',
                        code: 'UCNP&W-107',
                        name: 'Contrôle qualité avancé',
                        professor: 'Mme. BENALI Fatima',
                        location: 'Laboratoire CQ, S18',
                        room: 'B732',
                        duration: '2h00',
                        type: 'Travaux pratiques',
                        equipment: 'Machines à mesurer 3D'
                    },
                    {
                        day: 'Mercredi',
                        time: '10h45-12h15',
                        code: 'UCNP&W-108',
                        name: 'Maintenance préventive',
                        professor: 'M. RAHMANI Hassan',
                        location: 'Atelier Maintenance, S19',
                        room: 'B733',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Outillage maintenance'
                    },
                    {
                        day: 'Mercredi',
                        time: '13h30-15h30',
                        code: 'UCNP&W-109',
                        name: 'Projet usinage',
                        professor: 'M. ALAMI Mustapha',
                        location: 'Atelier Projets, S20',
                        room: 'B734',
                        duration: '2h00',
                        type: 'Projet',
                        equipment: 'Matériel complet usinage'
                    },

                    // Jeudi
                    {
                        day: 'Jeudi',
                        time: '08h30-10h00',
                        code: 'UCNP&W-110',
                        name: 'Soudage et assemblage',
                        professor: 'M. FASSI Omar',
                        location: 'Atelier Soudage, S21',
                        room: 'B735',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Postes à souder MAG/TIG'
                    },
                    {
                        day: 'Jeudi',
                        time: '10h15-11h45',
                        code: 'UCNP&W-111',
                        name: 'Gestion de production',
                        professor: 'Mme. CHAKIR Najat',
                        location: 'Salle de cours B',
                        room: 'B204',
                        duration: '1h30',
                        type: 'Cours magistral',
                        equipment: 'Tableau + Logiciel ERP'
                    },
                    {
                        day: 'Jeudi',
                        time: '13h30-15h30',
                        code: 'UCNP&W-112',
                        name: 'Usinage de précision',
                        professor: 'M. BENCHELIGI Ahmed',
                        location: 'Atelier Précision, S22',
                        room: 'B736',
                        duration: '2h00',
                        type: 'Travaux pratiques',
                        equipment: 'Rectifieuses de précision'
                    },

                    // Vendredi
                    {
                        day: 'Vendredi',
                        time: '08h30-10h00',
                        code: 'UCNP&W-113',
                        name: 'Sécurité et prévention',
                        professor: 'Mme. MAHJOUB Latifa',
                        location: 'Amphithéâtre B',
                        room: 'A102',
                        duration: '1h30',
                        type: 'Cours magistral',
                        equipment: 'Équipements sécurité'
                    },
                    {
                        day: 'Vendredi',
                        time: '10h15-12h15',
                        code: 'UCNP&W-114',
                        name: 'Projet final',
                        professor: 'M. ALAMI Mustapha',
                        location: 'Atelier Projets, S20',
                        room: 'B734',
                        duration: '2h00',
                        type: 'Projet',
                        equipment: 'Matériel complet'
                    }
                ]
            },
            {
                id: 'vivier-systemes-electriques',
                name: 'Vivier systèmes électriques',
                subtitle: 'Semaine 4 du 20/01/2025 au 26/01/2025',
                week: 'S04',
                color: 'var(--accent-purple)',
                courses: [
                    // Lundi
                    {
                        day: 'Lundi',
                        time: '08h30-10h00',
                        code: 'ELECT-101',
                        name: 'Électricité industrielle',
                        professor: 'M. ZAKI Abdelillah',
                        location: 'Laboratoire Électricité, S30',
                        room: 'C101',
                        duration: '1h30',
                        type: 'Cours magistral',
                        equipment: 'Tableaux électriques + Multimètres'
                    },
                    {
                        day: 'Lundi',
                        time: '10h15-11h45',
                        code: 'ELECT-102',
                        name: 'Automates programmables',
                        professor: 'Mme. AMLAL Asma',
                        location: 'Salle Automatisme, S31',
                        room: 'C102',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Automates Siemens S7-1200'
                    },
                    {
                        day: 'Lundi',
                        time: '13h30-15h30',
                        code: 'ELECT-103',
                        name: 'Schémas électriques',
                        professor: 'M. BENJELLOUN Rachid',
                        location: 'Salle CAO, S32',
                        room: 'C103',
                        duration: '2h00',
                        type: 'Travaux pratiques',
                        equipment: 'Logiciel EPLAN + TracePro'
                    },

                    // Mardi
                    {
                        day: 'Mardi',
                        time: '08h30-10h30',
                        code: 'ELECT-104',
                        name: 'Moteurs et variateurs',
                        professor: 'M. LARHRAICH Younes',
                        location: 'Atelier Moteurs, S33',
                        room: 'C104',
                        duration: '2h00',
                        type: 'Travaux pratiques',
                        equipment: 'Moteurs triphasés + Variateurs ABB'
                    },
                    {
                        day: 'Mardi',
                        time: '10h45-12h15',
                        code: 'ELECT-105',
                        name: 'Régulation et asservissement',
                        professor: 'Mme. BENAZZA Samira',
                        location: 'Laboratoire Régulation, S34',
                        room: 'C105',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Contrôleurs PID + Capteurs'
                    },

                    // Mercredi
                    {
                        day: 'Mercredi',
                        time: '08h30-10h00',
                        code: 'ELECT-106',
                        name: 'Habilitation électrique',
                        professor: 'M. SABIR Mustapha',
                        location: 'Amphithéâtre C',
                        room: 'C201',
                        duration: '1h30',
                        type: 'Formation sécurité',
                        equipment: 'Matériel protection individuelle'
                    },
                    {
                        day: 'Mercredi',
                        time: '10h15-11h45',
                        code: 'ELECT-107',
                        name: 'Réseaux industriels',
                        professor: 'M. BENALI Karim',
                        location: 'Salle Réseaux, S35',
                        room: 'C106',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Switchs Industriels + Profibus'
                    },
                    {
                        day: 'Mercredi',
                        time: '13h30-15h30',
                        code: 'ELECT-108',
                        name: 'Projet électrique',
                        professor: 'M. ZAKI Abdelillah',
                        location: 'Atelier Projets, S36',
                        room: 'C107',
                        duration: '2h00',
                        type: 'Projet',
                        equipment: 'Armoires électriques'
                    },

                    // Jeudi
                    {
                        day: 'Jeudi',
                        time: '08h30-10h30',
                        code: 'ELECT-109',
                        name: 'Électronique de puissance',
                        professor: 'Mme. KHALIL Latifa',
                        location: 'Laboratoire Électronique, S37',
                        room: 'C108',
                        duration: '2h00',
                        type: 'Travaux pratiques',
                        equipment: 'Oscilloscopes + Alimentations'
                    },
                    {
                        day: 'Jeudi',
                        time: '10h45-12h15',
                        code: 'ELECT-110',
                        name: 'Installation électrique',
                        professor: 'M. TALEB Ahmed',
                        location: 'Atelier Installation, S38',
                        room: 'C109',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Matériel câblage industriel'
                    },

                    // Vendredi
                    {
                        day: 'Vendredi',
                        time: '08h30-10h00',
                        code: 'ELECT-111',
                        name: 'Maintenance électrique',
                        professor: 'M. SAIDANI Hassan',
                        location: 'Atelier Maintenance, S39',
                        room: 'C110',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Outils diagnostic électrique'
                    },
                    {
                        day: 'Vendredi',
                        time: '10h15-12h15',
                        code: 'ELECT-112',
                        name: 'Projet final électrique',
                        professor: 'M. ZAKI Abdelillah',
                        location: 'Atelier Projets, S36',
                        room: 'C107',
                        duration: '2h00',
                        type: 'Projet',
                        equipment: 'Installation complète'
                    }
                ]
            },
            {
                id: 'usinage-cdfq-001-24-figeac',
                name: 'Usinage CDFQ 001-24 FIGEAC',
                subtitle: 'Semaine 4 du 20/01/2025 au 26/01/2025',
                week: 'S04',
                color: 'var(--accent-teal)',
                courses: [
                    // Lundi
                    {
                        day: 'Lundi',
                        time: '08h30-10h00',
                        code: 'CDFQ-101',
                        name: 'Techniques d\'usinage',
                        professor: 'M. MOUHIB Abdelhak',
                        location: 'Atelier Principal, S40',
                        room: 'D101',
                        duration: '1h30',
                        type: 'Cours magistral',
                        equipment: 'Échantillons + Projecteur'
                    },
                    {
                        day: 'Lundi',
                        time: '10h15-11h45',
                        code: 'CDFQ-102',
                        name: 'Contrôle dimensionnel',
                        professor: 'Mme. ABADA Fatima',
                        location: 'Laboratoire CQ, S41',
                        room: 'D102',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Instruments de mesure'
                    },
                    {
                        day: 'Lundi',
                        time: '13h30-15h30',
                        code: 'CDFQ-103',
                        name: 'Usinage sur CNC',
                        professor: 'M. BENALI Mohamed',
                        location: 'Atelier CNC, S42',
                        room: 'D103',
                        duration: '2h00',
                        type: 'Travaux pratiques',
                        equipment: 'Machine CNC HAAS VF-2'
                    },

                    // Mardi
                    {
                        day: 'Mardi',
                        time: '08h30-10h30',
                        code: 'CDFQ-104',
                        name: 'Fraisage avancé',
                        professor: 'M. ALAMI Hassan',
                        location: 'Atelier Fraisage, S43',
                        room: 'D104',
                        duration: '2h00',
                        type: 'Travaux pratiques',
                        equipment: 'Centres DMG Mori'
                    },
                    {
                        day: 'Mardi',
                        time: '10h45-12h15',
                        code: 'CDFQ-105',
                        name: 'Programmation CNC',
                        professor: 'Mme. BENAZZOUZ Samira',
                        location: 'Salle CAO, S44',
                        room: 'D105',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Workstations + Mastercam'
                    },

                    // Mercredi
                    {
                        day: 'Mercredi',
                        time: '08h30-10h00',
                        code: 'CDFQ-106',
                        name: 'Métrologie spatiale',
                        professor: 'M. RAHMANI Ahmed',
                        location: 'Laboratoire Métro, S45',
                        room: 'D106',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'CMM Zeiss'
                    },
                    {
                        day: 'Mercredi',
                        time: '10h15-11h45',
                        code: 'CDFQ-107',
                        name: 'Études de cas',
                        professor: 'Mme. TAZI Khadija',
                        location: 'Salle Études, S46',
                        room: 'D107',
                        duration: '1h30',
                        type: 'Travaux dirigés',
                        equipment: 'Cas pratiques'
                    },
                    {
                        day: 'Mercredi',
                        time: '13h30-15h30',
                        code: 'CDFQ-108',
                        name: 'Projet usinage',
                        professor: 'M. MOUHIB Abdelhak',
                        location: 'Atelier Projets, S47',
                        room: 'D108',
                        duration: '2h00',
                        type: 'Projet',
                        equipment: 'Pièce complète'
                    },

                    // Jeudi
                    {
                        day: 'Jeudi',
                        time: '08h30-10h30',
                        code: 'CDFQ-109',
                        name: 'Rectification',
                        professor: 'M. SAIDI Youssef',
                        location: 'Atelier Rectif, S48',
                        room: 'D109',
                        duration: '2h00',
                        type: 'Travaux pratiques',
                        equipment: 'Rectifieuses Jung'
                    },
                    {
                        day: 'Jeudi',
                        time: '10h45-12h15',
                        code: 'CDFQ-110',
                        name: 'Ajustage et finition',
                        professor: 'Mme. KETTANI Latifa',
                        location: 'Atelier Finitions, S49',
                        room: 'D110',
                        duration: '1h30',
                        type: 'Travaux pratiques',
                        equipment: 'Outils d\'ajustage'
                    },

                    // Vendredi
                    {
                        day: 'Vendredi',
                        time: '08h30-10h00',
                        code: 'CDFQ-111',
                        name: ' Qualité et normalisation',
                        professor: 'M. FASSI Omar',
                        location: 'Salle Qualité, S50',
                        room: 'D111',
                        duration: '1h30',
                        type: 'Cours magistral',
                        equipment: 'Normes ISO + Documentation'
                    },
                    {
                        day: 'Vendredi',
                        time: '10h15-12h15',
                        code: 'CDFQ-112',
                        name: 'Soutenance projet',
                        professor: 'M. MOUHIB Abdelhak',
                        location: 'Amphithéâtre D',
                        room: 'D201',
                        duration: '2h00',
                        type: 'Soutenance',
                        equipment: 'Salle de soutenance'
                    }
                ]
            }
        ];
    }

    // Affiche tous les groupes
    displayGroups() {
        const groupsGrid = document.getElementById('groupsGrid');
        if (!groupsGrid) return;

        // Vider le conteneur
        groupsGrid.innerHTML = '';

        // Afficher chaque groupe
        this.groups.forEach(group => {
            const groupCard = this.createGroupCard(group);
            groupsGrid.appendChild(groupCard);
        });
    }

    // Crée une carte de groupe
    createGroupCard(group) {
        const card = document.createElement('div');
        card.className = 'group-card';
        card.style.setProperty('--group-color', group.color);
        card.onclick = () => this.showPlanning(group.id);

        card.innerHTML = `
            <div class="group-header">
                <div class="group-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" fill="currentColor"/>
                    </svg>
                </div>
                <div class="group-info">
                    <h3 class="group-name">${group.name}</h3>
                    <p class="group-subtitle">${group.subtitle}</p>
                </div>
                <div class="group-week">${group.week}</div>
            </div>
            <div class="group-stats">
                <div class="stat">
                    <span class="stat-number">${group.courses.length}</span>
                    <span class="stat-label">Cours</span>
                </div>
                <div class="stat">
                    <span class="stat-number">5</span>
                    <span class="stat-label">Jours</span>
                </div>
            </div>
        `;

        return card;
    }

    // Affiche le planning d'un groupe
    showPlanning(groupId) {
        const group = this.groups.find(g => g.id === groupId);
        if (!group) return;

        this.currentGroup = group;
        const modal = document.getElementById('planningModal');
        const modalTitle = document.getElementById('modalTitle');
        const planningGrid = document.getElementById('planningGrid');

        if (modal && modalTitle && planningGrid) {
            modalTitle.textContent = `Planning - ${group.name}`;
            planningGrid.innerHTML = this.generatePlanningHTML(group);
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    // Génère le HTML du planning
    generatePlanningHTML(group) {
        const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
        const timeSlots = [
            '08h00-09h30', '09h30-11h00', '11h00-12h30',
            '13h30-15h00', '15h00-16h30', '16h30-18h00'
        ];

        let html = '<div class="time-column">';
        
        // En-tête des jours
        html += '<div class="time-header"></div>';
        days.forEach(day => {
            html += `<div class="day-header">${day}</div>`;
        });

        // Créneaux horaires et cours
        timeSlots.forEach(timeSlot => {
            html += `<div class="time-slot">${timeSlot}</div>`;
            
            days.forEach(day => {
                const course = group.courses.find(c => 
                    c.day === day && c.time === timeSlot
                );
                
                if (course) {
                    html += `
                        <div class="course-card">
                            <div class="course-code">${course.code}</div>
                            <div class="course-name">${course.name}</div>
                            <div class="course-professor">${course.professor}</div>
                            <div class="course-location">${course.location}</div>
                        </div>
                    `;
                } else {
                    html += '<div class="course-empty"></div>';
                }
            });
        });

        html += '</div>';
        return html;
    }

    // Ferme le planning
    closePlanning() {
        const modal = document.getElementById('planningModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        this.currentGroup = null;
    }

    // Met à jour les informations de la semaine
    updateWeekInfo() {
        // Cette méthode peut être implémentée pour mettre à jour l'affichage
        // des informations de la semaine dans l'interface
        console.log('Mise à jour des informations de la semaine');
    }

    // Affiche une erreur
    showError(message) {
        console.error(message);
        // Cette méthode peut être implémentée pour afficher les erreurs
        // à l'utilisateur dans l'interface
    }
}

// Initialiser l'application quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    window.app = new PlanningApp();
});

// Fonctions globales pour l'interface
function showPlanning(groupId) {
    if (window.app) {
        window.app.showPlanning(groupId);
    }
}

function closePlanning() {
    if (window.app) {
        window.app.closePlanning();
    }
}
