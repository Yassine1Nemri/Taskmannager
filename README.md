# Application de Gestion de Tâches - Full Stack

## 📋 Fonctionnalités

- ✅ **Backend Spring Boot** avec API REST complète
- ✅ **Frontend React** avec interface moderne
- ✅ **Base de données MySQL** avec JPA/Hibernate
- ✅ **CRUD complet** pour les tâches
- ✅ **Recherche et filtrage** par statut et date
- ✅ **Interface utilisateur responsive** avec Bootstrap
- ✅ **Configuration CORS** pour la communication frontend/backend
- ✅ **Scripts de démarrage** pour Windows et Linux/Mac
- ✅ **Configuration Docker** pour le déploiement
- ✅ **Documentation complète** et collection Postman

## 🛠️ Technologies Utilisées

### Backend
- **Java 21** avec Spring Boot 3.2.0
- **Spring Data JPA** pour la persistance
- **MySQL** (XAMPP) pour la base de données
- **MapStruct** pour le mapping DTO/Entity
- **Maven** pour la gestion des dépendances

### Frontend
- **React 18** avec React Router
- **Axios** pour les appels API
- **Bootstrap 5** et React-Bootstrap pour l'UI
- **Node.js** et npm

### Infrastructure
- **Docker** et Docker Compose
- **XAMPP** pour MySQL
- **Postman** pour tester l'API

## 📋 Prérequis

### Système
- **Java JDK 21** installé et configuré
- **Maven 3.6+** installé et configuré
- **Node.js 16+** et npm installés
- **XAMPP** installé et MySQL démarré
- **Git** (optionnel)

### Vérification des prérequis
```bash
# Vérifier Java
java -version

# Vérifier Maven
mvn -version

# Vérifier Node.js
node -v
npm -v
```

## 🚀 Installation et Démarrage

### Option 1: Démarrage Manuel

#### 1. Préparer la Base de Données
**IMPORTANT**: La base de données `taskdb` sera créée automatiquement lors du premier démarrage de l'application Spring Boot. Vous n'avez **PAS besoin** de la créer manuellement dans phpMyAdmin.

Assurez-vous simplement que :
- XAMPP est démarré
- Le service MySQL est actif sur le port 3306
- L'utilisateur `root` n'a pas de mot de passe (configuration par défaut de XAMPP)

#### 2. Démarrer le Backend
```bash
# Naviguer vers le répertoire backend
cd backend

# Compiler et démarrer l'application Spring Boot
mvn spring-boot:run
```

**Note sur le port 8080**: Si le port 8080 est utilisé par Jenkins ou une autre application, vous pouvez le changer dans `src/main/resources/application.properties` :
```properties
server.port=8081
```

#### 3. Démarrer le Frontend
```bash
# Ouvrir un nouveau terminal
# Naviguer vers le répertoire frontend
cd frontend

# Installer les dépendances (première fois seulement)
npm install

# Démarrer l'application React
npm start
```

### Option 2: Scripts de Démarrage Automatique

#### Windows
```bash
# Double-cliquer sur start.bat ou exécuter dans PowerShell
.\start.bat
```

#### Linux/Mac
```bash
# Rendre le script exécutable (Linux/Mac seulement)
chmod +x start.sh

# Exécuter le script
./start.sh
```

### Option 3: Docker (Recommandé)

```bash
# Démarrer tous les services avec Docker Compose
docker-compose up -d

# Voir les logs
docker-compose logs -f

# Arrêter les services
docker-compose down
```

## 🌐 Accès à l'Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080 (ou 8081 si changé)
- **Base de données**: localhost:3306 (via XAMPP)

## 📚 API Endpoints

### Tâches
- `GET /api/tasks` - Récupérer toutes les tâches
- `GET /api/tasks/{id}` - Récupérer une tâche par ID
- `POST /api/tasks` - Créer une nouvelle tâche
- `PUT /api/tasks/{id}` - Mettre à jour une tâche
- `DELETE /api/tasks/{id}` - Supprimer une tâche

### Recherche et Filtrage
- `GET /api/tasks/search?status=PENDING` - Filtrer par statut
- `GET /api/tasks/search?dueDate=2024-01-15` - Filtrer par date
- `GET /api/tasks/search?keyword=important` - Rechercher par mot-clé
- `GET /api/tasks/statuses` - Récupérer tous les statuts

## 🗄️ Structure de la Base de Données

### Table `tasks`
```sql
CREATE TABLE tasks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('PENDING', 'IN_PROGRESS', 'DONE') DEFAULT 'PENDING',
    due_date DATE
);
```

## 🎨 Interface Utilisateur

### Pages Disponibles
1. **Liste des Tâches** (`/`) - Affichage de toutes les tâches avec filtres
2. **Ajouter une Tâche** (`/add`) - Formulaire de création
3. **Modifier une Tâche** (`/edit/:id`) - Formulaire de modification

### Fonctionnalités UI
- ✅ Affichage en grille des tâches
- ✅ Filtrage par statut (PENDING, IN_PROGRESS, DONE)
- ✅ Recherche par mot-clé
- ✅ Formulaire de création/modification
- ✅ Confirmation de suppression
- ✅ Design responsive avec Bootstrap
- ✅ Navigation intuitive

## ⚙️ Configuration

### Backend (`application.properties`)
```properties
# Base de données MySQL (XAMPP)
spring.datasource.url=jdbc:mysql://localhost:3306/taskdb?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# Serveur
server.port=8080

# CORS
spring.web.cors.allowed-origins=http://localhost:3000,http://localhost:4200
```

### Frontend (`package.json`)
```json
{
  "proxy": "http://localhost:8080"
}
```

## 🔧 Dépannage

### Problèmes Courants

#### 1. Port 8080 déjà utilisé
**Solution**: Changer le port dans `application.properties`
```properties
server.port=8081
```
Puis mettre à jour le proxy dans `frontend/package.json` :
```json
{
  "proxy": "http://localhost:8081"
}
```

#### 2. Erreur de connexion MySQL
**Vérifications**:
- XAMPP est-il démarré ?
- Le service MySQL est-il actif ?
- Le port 3306 est-il libre ?

#### 3. Erreur CORS
**Vérifications**:
- Le backend est-il démarré sur le bon port ?
- La configuration CORS est-elle correcte ?
- Le frontend utilise-t-il le bon proxy ?

#### 4. Erreur de compilation Maven
**Solution**:
```bash
# Nettoyer et recompiler
mvn clean install
```

#### 5. Erreur npm
**Solution**:
```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install
```

## 📁 Structure du Projet

```
task-management-app/
├── backend/                          # Application Spring Boot
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/taskmanager/
│   │   │   │   ├── config/           # Configuration CORS
│   │   │   │   ├── controller/       # Contrôleurs REST
│   │   │   │   ├── dto/              # Objets de transfert
│   │   │   │   ├── entity/           # Entités JPA
│   │   │   │   ├── mapper/           # Mapping MapStruct
│   │   │   │   ├── repository/       # Repositories JPA
│   │   │   │   ├── service/          # Couche métier
│   │   │   │   └── TaskManagementApplication.java
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── data.sql          # Données de test
│   │   └── test/
│   └── pom.xml
├── frontend/                         # Application React
│   ├── public/
│   ├── src/
│   │   ├── components/               # Composants React
│   │   ├── services/                 # Services API
│   │   └── App.js
│   ├── package.json
│   └── README.md
├── docker-compose.yml               # Configuration Docker
├── Dockerfile.backend              # Dockerfile Backend
├── Dockerfile.frontend             # Dockerfile Frontend
├── start.bat                       # Script Windows
├── start.sh                        # Script Linux/Mac
├── postman_collection.json         # Tests API
└── README.md                       # Documentation
```

## 🧪 Tests

### Tests API avec Postman
1. Importer `postman_collection.json` dans Postman
2. Tester tous les endpoints de l'API
3. Vérifier les réponses et les codes de statut

### Tests Manuels
1. Créer une nouvelle tâche
2. Modifier une tâche existante
3. Supprimer une tâche
4. Filtrer par statut
5. Rechercher par mot-clé

## 📝 FAQ

### Q: Le port 8080 est utilisé par Jenkins, que faire ?
**R**: Changez le port dans `backend/src/main/resources/application.properties` :
```properties
server.port=8081
```
Puis mettez à jour le proxy dans `frontend/package.json` :
```json
{
  "proxy": "http://localhost:8081"
}
```

### Q: Dois-je créer la base de données `taskdb` manuellement dans phpMyAdmin ?
**R**: **NON** ! La base de données sera créée automatiquement lors du premier démarrage de l'application Spring Boot grâce à la configuration :
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/taskdb?createDatabaseIfNotExist=true
```

### Q: Quels sont les prérequis exacts pour exécuter ce projet ?
**R**: 
1. **Java JDK 21** installé
2. **Maven 3.6+** installé  
3. **Node.js 16+** et npm installés
4. **XAMPP** installé avec MySQL démarré
5. **Port 8080 libre** (ou changer le port)

### Q: Comment démarrer rapidement le projet ?
**R**: 
1. Démarrer XAMPP (MySQL)
2. Exécuter `start.bat` (Windows) ou `./start.sh` (Linux/Mac)
3. Ou utiliser Docker : `docker-compose up -d`

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

**🎉 Votre application de gestion de tâches est prête !** 