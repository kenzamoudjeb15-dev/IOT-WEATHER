# Part 3 - IoT Weather Monitoring

## Lancer en local
```
npm install
set MONGODB_URI=mongodb://127.0.0.1:27017/WeatherDB   (Windows)
export MONGODB_URI=mongodb://127.0.0.1:27017/WeatherDB (Mac/Linux)
npm start
```
Ouvrir http://localhost:3000

## Déploiement (Render + MongoDB Atlas)
1. **MongoDB Atlas** : créer un cluster gratuit, un utilisateur, et dans
   Network Access autoriser `0.0.0.0/0`. Copier l'URI :
   `mongodb+srv://USER:PASSWORD@cluster.mongodb.net/WeatherDB?retryWrites=true&w=majority`
2. **GitHub** : pousser le projet (le fichier `.env` et `node_modules` sont ignorés).
3. **Render** : New > Web Service > choisir le repo.
   - Build Command : `npm install`
   - Start Command : `node server.js`
   - Environment : ajouter `MONGODB_URI` = l'URI Atlas
   - Nom du service : **votre-nom-de-famille** (ex. `haneche` donne https://haneche.onrender.com)
4. Tester l'URL : bouton "Fetch Now", tableaux, suppression.

## Remise sur Moodle
Soumettre UNIQUEMENT l'URL publique, ex. `https://votrenom.onrender.com`
