# 🚀 Guide Déploiement InfinityFree - Planning Étudiants

## 📋 Pré-requis

Avant de commencer, assurez-vous d'avoir :
- [x] Testé la plateforme localement (voir GUIDE_TEST.md)
- [x] Validé toutes les fonctionnalités
- [x] Créé un compte InfinityFree
- [ ] Préparé les fichiers pour upload

## 📁 Fichiers à préparer

**Fichiers essentiels :**
```
✅ index.html          (Page principale)
✅ styles.css          (Styles CSS)
✅ script.js           (JavaScript)
✅ S8.xlsx             (Fichier Excel - sera remplacé chaque semaine)
```

**Fichiers optionnels :**
```
📄 README.md           (Documentation)
📄 package.json        (Configuration Node.js)
📄 GUIDE_TEST.md      (Guide de test)
```

## 🌐 Étapes de déploiement InfinityFree

### Étape 1 : Connexion à InfinityFree

1. **Connexion**
   - Allez sur [infinityfree.com](https://www.infinityfree.com)
   - Connectez-vous à votre compte
   - Accédez au panel d'administration

2. **Sélection du domaine**
   - Choisissez votre sous-domaine ou créez-en un nouveau
   - Notez l'URL qui sera : `https://[votre-sous-domaine].epizy.com`

### Étape 2 : Gestionnaire de fichiers

1. **Accès au gestionnaire**
   - Dans le panel InfinityFree, cliquez sur "File Manager"
   - Naviguez vers le dossier `htdocs`

2. **Nettoyage (si nécessaire)**
   - Supprimez les fichiers par défaut dans `htdocs`
   - Gardez uniquement les fichiers nécessaires

### Étape 3 : Upload des fichiers

**Méthode 1 : Upload direct**
1. **Upload des fichiers HTML/CSS/JS**
   - Cliquez sur "Upload Files"
   - Sélectionnez et uploadez : `index.html`, `styles.css`, `script.js`
   - Vérifiez que tous les fichiers sont dans `htdocs`

2. **Upload du fichier Excel S8.xlsx**
   - Uploadez `S8.xlsx` (le fichier Excel de la semaine en cours)
   - Placez-le dans `htdocs` aussi

**Méthode 2 : ZIP (recommandé)**
1. **Créer une archive ZIP**
   ```bash
   # Sur votre ordinateur, créez un fichier ZIP contenant :
   index.html
   styles.css
   script.js
   S8.xlsx
   ```

2. **Upload du ZIP**
   - Uploadez le fichier ZIP dans `htdocs`
   - Utilisez la fonction "Extract" du gestionnaire
   - Supprimez le ZIP après extraction

### Étape 4 : Vérification

**Structure finale sur InfinityFree :**
```
htdocs/
├── index.html          ✅ Fichier principal
├── styles.css          ✅ Styles CSS
├── script.js           ✅ JavaScript
└── S8.xlsx             ✅ Excel de la semaine en cours
```

### Étape 5 : Test de l'URL

1. **Test de l'accès**
   - Allez à votre URL : `https://[votre-sous-domaine].epizy.com`
   - Vérifiez que la page se charge

2. **Test des fonctionnalités**
   - Navigation entre sections
   - Affichage des groupes
   - Interface responsive

## 🔧 Configuration avancée

### Configuration DNS (optionnel)
Si vous utilisez un domaine personnalisé :
1. Ajout des enregistrements DNS
2. Configuration SSL
3. Redirection www/non-www

### Optimisations performance
1. **Compression**
   - Activez la compression GZIP dans le panel
   - Optimisez les images si ajoutées

2. **Cache**
   - Configurez les headers de cache
   - Activez le CDN InfinityFree

## 🚨 Dépannage

### Problème : Page blanche
**Solutions :**
- Vérifiez que `index.html` est bien dans `htdocs`
- Vérifiez les permissions des fichiers (644)
- Consultez les logs d'erreur InfinityFree

### Problème : Styles cassés
**Solutions :**
- Vérifiez que `styles.css` est uploadé
- Vérifiez les chemins relatifs dans `index.html`
- Videz le cache navigateur

### Problème : JavaScript ne fonctionne pas
**Solutions :**
- Vérifiez que `script.js` est uploadé
- Consultez la console navigateur (F12)
- Vérifiez les erreurs de console

### Problème : Excel ne s'affiche pas
**Solutions :**
- Vérifiez que `S8.xlsx` est uploadé
- Vérifiez le format du fichier (.xlsx)
- Consultez la console navigateur pour les erreurs de chargement

## 📊 Mise en route

### Première utilisation
1. **Accédez à votre plateforme**
   - URL : `https://[votre-sous-domaine].epizy.com`

2. **Testez avec le fichier S8.xlsx**
   - Vérifiez que les groupes s'affichent correctement
   - Testez l'ouverture des plannings

### Maintenance hebdomadaire
1. **Mise à jour des plannings**
   - Remplacez le fichier `S8.xlsx` par le nouveau fichier de la semaine
   - La plateforme se met à jour automatiquement
   - Aucun rechargement de la page n'est nécessaire

2. **Sauvegarde**
   - Sauvegardez vos fichiers Excel localement
   - Gardez une copie de la configuration

## 📱 Instructions pour les utilisateurs

**Pour les étudiants :**
1. Accédez à l'URL fournie
2. Sélectionnez votre groupe/classe
3. Consultez votre planning
4. Interface responsive pour mobile/tablette

**Pour les administrateurs :**
1. Préparez le fichier Excel chaque semaine selon le format spécifié
2. Uploadez le fichier `S8.xlsx` via le gestionnaire de fichiers InfinityFree
3. Vérifiez l'affichage des nouveaux plannings

## ✅ Checklist finale

- [ ] Compte InfinityFree créé
- [ ] Sous-domaine configuré
- [ ] Fichiers uploadés dans `htdocs`
- [ ] Structure des fichiers vérifiée
- [ ] URL accessible et fonctionnelle
- [ ] Navigation testée
- [ ] Groupes visibles
- [ ] Responsive design vérifié
- [ ] Fichier S8.xlsx testé

## 🎯 URL finale

Après déploiement, votre plateforme sera accessible à :
**`https://[votre-sous-domaine].epizy.com`**

Exemple : `https://planning-etudiants.epizy.com`

---
**Note :** Les fichiers sources restent disponibles localement pour modifications futures.