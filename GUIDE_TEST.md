# 🧪 Guide de Test - Plateforme Planning Étudiants

## 🎯 Objectif
Tester la plateforme localement avant déploiement sur InfinityFree

## 📋 Étapes de Test

### 1. Accès à la plateforme
✅ **Serveur démarré** : http://localhost:8000
- Ouvrez votre navigateur
- Allez à l'adresse : **http://localhost:8000**
- La plateforme devrait se charger

### 2. Test de l'interface principale

**À tester :**
- [ ] **Page d'accueil** : Vérifier l'affichage du hero avec le titre
- [ ] **Navigation** : Tester les boutons "Accueil", "Upload", "À propos"
- [ ] **Groupes d'exemple** : Vérifier l'affichage des 3 groupes
- [ ] **Design** : Confirmer les couleurs bleues et l'interface moderne

### 3. Test des fonctionnalités

**Navigation entre sections :**
1. Cliquer sur "Nouveau Planning" → Interface d'upload
2. Cliquer sur "À propos" → Page d'informations
3. Cliquer sur "Accueil" → Retour à la page principale

**Test des groupes d'exemple :**
1. Cliquer sur "Usinage USFQ 041-24 P&WM" → Planning du groupe
2. Vérifier l'affichage de la grille des cours
3. Cliquer sur "Retour" → Retour à la liste
4. Répéter pour "Vivier systèmes électriques"
5. Répéter pour "Usinage CDFQ 001-24 FIGEAC"

### 4. Test de l'interface d'upload

**Interface drag & drop :**
1. Aller sur la section "Upload"
2. Vérifier la zone de glissement-déposer
3. Tester la simulation d'upload de fichier
4. Vérifier la barre de progression
5. Tester la sélection de fichier manuelle

### 5. Test responsive

**Sur ordinateur :**
- Interface complète en grille
- Navigation horizontale
- Affichage détaillé des cours

**Test mobile/tablette :**
- Redimensionner la fenêtre du navigateur
- Vérifier l'adaptation mobile
- Tester la navigation tactile

## 📱 Résultats attendus

### Page d'accueil
```
Plateforme Planning Étudiants
└── Hero section avec bouton "Nouveau Planning"
└── Section "Groupes Disponibles"
    ├── Carte "Usinage USFQ 041-24 P&WM" (10 cours)
    ├── Carte "Vivier systèmes électriques" (10 cours)  
    └── Carte "Usinage CDFQ 001-24 FIGEAC" (10 cours)
```

### Page Planning
```
Planning du groupe : [Nom du groupe]
└── Grille : 7 colonnes (7 jours de la semaine)
└── Créneaux : 8h-18h par pas de 30 minutes
└── Cours : Format Code + Nom + Professeur + Lieu
```

### Interface Upload
```
Upload section
└── Zone drag & drop
    ├── Icône upload
    ├── Texte "Glissez votre fichier ici"
    └── Bouton "Sélectionner un fichier"
└── 3 cartes d'information
```

## 🚨 Si des problèmes apparaissent

### Problème : Page ne se charge pas
**Solution :**
1. Vérifier que le serveur est démarré
2. Tester http://localhost:8000
3. Redémarrer le serveur si nécessaire

### Problème : Interface cassée
**Solution :**
1. Vider le cache du navigateur (Ctrl+F5)
2. Vérifier la console développeur (F12)
3. S'assurer que tous les fichiers sont présents

### Problème : Fonctionnalités ne marchent pas
**Solution :**
1. Vérifier JavaScript activé
2. Tester sur différents navigateurs
3. Consulter la console pour erreurs

## ✅ Checklist de validation

- [ ] Page d'accueil se charge correctement
- [ ] Navigation fonctionne entre toutes les sections
- [ ] 3 groupes d'exemple s'affichent
- [ ] Clic sur groupe ouvre le planning
- [ ] Planning s'affiche en grille
- [ ] Interface d'upload est fonctionnelle
- [ ] Design responsive fonctionne
- [ ] Couleurs bleues bien appliquées
- [ ] Animations et transitions fluides

## 🎯 Préparation pour InfinityFree

Une fois tous les tests validés, voici ce qu'il faut faire pour InfinityFree :

### Fichiers à uploader :
1. **index.html** ← Page principale
2. **styles.css** ← Feuille de styles
3. **script.js** ← Logique JavaScript
4. **S04_Planning_Exemple.xlsx** ← Fichier d'exemple

### Dossier de destination :
- Uploader dans le dossier `htdocs` d'InfinityFree
- Tous les fichiers dans le même dossier racine
- Structure finale sur InfinityFree :
```
htdocs/
├── index.html
├── styles.css
├── script.js
└── S04_Planning_Exemple.xlsx
```

## 📞 Support

Si vous rencontrez des problèmes :
1. Consultez ce guide de test
2. Vérifiez les erreurs dans la console navigateur (F12)
3. Testez sur différents navigateurs
4. Assurez-vous que tous les fichiers sont présents

---
**Test en cours : http://localhost:8000**