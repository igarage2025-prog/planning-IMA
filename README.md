# Plateforme Planning Étudiants

Une application web dynamique pour la gestion et l'affichage des plannings de cours étudiants, transformant les fichiers Excel en interface web moderne et responsive.

## 🚀 Fonctionnalités

- **📁 Import Excel automatique** : Traitement intelligent des fichiers Excel contenant les plannings
- **👥 Multi-groupes** : Gestion de plusieurs classes/groupes dans un même fichier
- **📱 Interface responsive** : Optimisée pour desktop, tablette et mobile
- **🎨 Design moderne** : Interface épurée avec palette de couleurs bleues
- **📅 Navigation intuitive** : Sélection facile entre les groupes et plannings
- **⚡ Chargement rapide** : Performance optimisée pour l'affichage des données
- **📊 Export PDF** : Fonctionnalité d'export pour impression (en développement)

## 🛠️ Installation et Déploiement

### Option 1 : Déploiement sur InfinityFree

1. **Créer un compte InfinityFree** : Inscrivez-vous sur [InfinityFree](https://www.infinityfree.com)
2. **Créer un sous-domaine** : Configurez votre domaine dans le panel InfinityFree
3. **Upload des fichiers** :
   - Uploadez tous les fichiers (`index.html`, `styles.css`, `script.js`) dans le répertoire `htdocs`
   - Placez le fichier Excel `S8.xlsx` dans le répertoire `htdocs` (ce fichier sera remplacé chaque semaine)
4. **Accès** : Votre plateforme sera accessible via votre URL InfinityFree

### Option 2 : Déploiement sur GitHub Pages

1. Créez un repository GitHub
2. Uploadez tous les fichiers dans le repository
3. Activez GitHub Pages dans les paramètres
4. La plateforme sera accessible via `https://votre-username.github.io/nom-du-repo`

### Option 3 : Serveur local (pour développement)

1. Placez tous les fichiers dans un dossier
2. Lancez un serveur local :
   ```bash
   # Avec Python 3
   python -m http.server 8000
   
   # Avec Node.js
   npx http-server
   ```
3. Accédez via `http://localhost:8000`

## 📋 Format du fichier Excel

### Structure attendue

La plateforme accepte les fichiers Excel (.xlsx/.xls) avec la structure suivante :

- **Chaque feuille** représente un groupe/classe
- **Nom de la feuille** : Nom du groupe (ex: "Usinage USFQ 041-24 P&WM - s.03")
- **Ligne 0** : Titre du groupe et dates de la semaine
- **Ligne 2** : Jours de la semaine (Lundi, Mardi, Mercredi, etc.)
- **Colonnes suivantes** : Un jour par colonne avec les cours organisés verticalement

### Format des cours

Chaque cours doit être formaté selon ce modèle :
```
HHhMM-HHhMM\nCodeCours-NomCours\nProfesseur\nLieu
```

Exemple :
```
09h00-10h45\nUCNP&W-102 Métrologie\nAlamine\nAtelier Charles Lindbergh, S14 B727
```

### Exemple de structure

| Planning du groupe : Usinage USFQ 041-24 P&WM | Unnamed: 1 | Unnamed: 2 | Unnamed: 3 | Unnamed: 4 |
|---|---|---|---|---|
| Semaine 3 du 13/01/2025 au 19/01/2025 | | | | Edité le... |
| | | | | |
| Lundi 13 | Mardi 14 | Mercredi 15 | Jeudi 16 | Vendredi 17 |
| | | 09h00-10h45... | | |

## 🎨 Design et Personnalisation

### Palette de couleurs

La plateforme utilise une palette de couleurs basée sur le bleu :

- **Primary Blue** : `#0066FF` (boutons principaux, liens)
- **Primary Light** : `#3385FF` (états hover, accents)
- **Primary Dark** : `#0052CC` (états actifs, focus)
- **Primary Background** : `#F0F8FF` (arrière-plans légers)

### Personnalisation

Vous pouvez personnaliser l'apparence en modifiant les variables CSS dans `styles.css` :

```css
:root {
    --primary-500: #0066FF;    /* Couleur principale */
    --primary-400: #3385FF;    /* Couleur hover */
    --primary-600: #0052CC;    /* Couleur active */
    --primary-50: #F0F8FF;     /* Arrière-plan léger */
}
```

## 📱 Utilisation

### 1. Page d'accueil

- **Sélection de groupe** : Cliquez sur une carte de groupe pour voir son planning
- **Upload** : Cliquez sur "Nouveau Planning" pour télécharger un nouveau fichier Excel

### 2. Upload de fichier

- **Glisser-déposer** : Glissez votre fichier Excel dans la zone
- **Sélection manuelle** : Cliquez sur "Sélectionner un fichier"
- **Traitement** : La plateforme analyse automatiquement le fichier

### 3. Vue Planning

- **Navigation** : Bouton "Retour" pour revenir à la liste des groupes
- **Actions** : Export PDF (en développement), Nouveau planning
- **Affichage** : Grille des créneaux horaires avec cours organisés

### 4. Interface responsive

- **Desktop** : Vue complète avec grille détaillée
- **Tablette** : Adaptation du layout avec navigation optimisée
- **Mobile** : Interface tactile avec navigation simplifiée

## 🔧 Configuration avancée

### Ajout de nouvelles fonctionnalités

1. **Exporter en PDF** : Intégrer une librairie comme jsPDF
2. **Calendrier** : Ajouter une vue calendrier mensuelle
3. **Notifications** : Système d'alertes pour les changements
4. **Synchronisation** : API pour synchronisation automatique

### Optimisation des performances

1. **Lazy loading** : Chargement différé des plannings
2. **Cache** : Mise en cache des données traitées
3. **Compression** : Compression des assets CSS/JS
4. **CDN** : Utilisation d'un CDN pour les ressources externes

## 🐛 Dépannage

### Problèmes courants

**Le fichier Excel n'est pas reconnu :**
- Vérifiez que le format est .xlsx ou .xls
- Assurez-vous que chaque feuille représente un groupe
- Vérifiez le format des cours (HHhMM-HHhMM\nCode...\n...)

**L'affichage est incorrect :**
- Videz le cache du navigateur
- Vérifiez que tous les fichiers CSS/JS sont bien uploadés
- Testez sur différents navigateurs

**La navigation ne fonctionne pas :**
- Vérifiez que JavaScript est activé
- Testez la console navigateur pour les erreurs
- Assurez-vous que tous les fichiers sont dans le même répertoire

## 📄 Licence

Ce projet est open source et disponible sous licence MIT.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer des améliorations
- Soumettre des pull requests
- Améliorer la documentation

## 📞 Support

Pour toute question ou problème :
1. Consultez la documentation ci-dessus
2. Vérifiez les problèmes courants
3. Ouvrez une issue sur le repository GitHub

---

**Développé avec ❤️ pour l'éducation**