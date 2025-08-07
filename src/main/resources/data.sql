-- Données de test pour l'application de gestion de tâches
-- Ce fichier peut être utilisé pour initialiser la base de données avec des exemples

INSERT INTO tasks (title, description, status, due_date) VALUES
('Réviser la documentation Spring Boot', 'Lire et comprendre la documentation officielle de Spring Boot 3.x', 'IN_PROGRESS', '2024-01-15'),
('Créer un projet React', 'Développer une application React moderne avec hooks et context', 'PENDING', '2024-01-20'),
('Configurer la base de données MySQL', 'Installer et configurer MySQL pour le projet de développement', 'DONE', '2024-01-10'),
('Implémenter l\'API REST', 'Créer les endpoints REST pour la gestion des utilisateurs', 'IN_PROGRESS', '2024-01-25'),
('Tests unitaires', 'Écrire les tests unitaires pour les services et contrôleurs', 'PENDING', '2024-01-30'),
('Optimiser les performances', 'Analyser et optimiser les requêtes de base de données', 'PENDING', '2024-02-05'),
('Déployer l\'application', 'Configurer le déploiement sur un serveur de production', 'PENDING', '2024-02-10'),
('Code review', 'Réviser le code des autres développeurs de l\'équipe', 'IN_PROGRESS', '2024-01-18'),
('Mise à jour des dépendances', 'Mettre à jour les versions des dépendances du projet', 'DONE', '2024-01-12'),
('Documentation API', 'Créer la documentation Swagger pour l\'API REST', 'PENDING', '2024-01-28'); 