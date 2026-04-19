// -- ============================================================
// -- SelfLearningSQL — Soutenance YouCode DWWM
// -- Exercices NIVEAU 2 : INTERMÉDIAIRE
// -- Objectif : JOIN, GROUP BY, HAVING, sous-requêtes
// -- ============================================================
// -- 📌 RÈGLE : Essaie d'écrire la requête avant de regarder
// --            l'exemple de résultat. Le résultat t'aide à vérifier.
// -- ============================================================

// -- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// -- BLOC 1 : INNER JOIN — correspondances mutuelles
// -- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// -- EX-01
// -- Afficher le nom, prénom de chaque apprenant avec le titre des formations
// -- auxquelles il est inscrit.
// -- 💡 utilisateurs → inscriptions → formations
// --
// -- Ta requête :


// -- Exemple de résultat (extrait) :
// -- ┌─────────┬────────┬─────────────────────────┐
// -- │ nom     │ prenom │ titre                   │
// -- ├─────────┼────────┼─────────────────────────┤
// -- │ Berrada │ Khalid │ Maîtriser la POO en PHP │
// -- │ Berrada │ Khalid │ SQL pour développeurs   │
// -- │ Berrada │ Khalid │ JavaScript Moderne      │
// -- │ Hamdani │ Nadia  │ Maîtriser la POO en PHP │
// -- │ ...     │ ...    │ ...                     │
// -- └─────────┴────────┴─────────────────────────┘


// -- EX-02
// -- Afficher chaque formation avec le nom complet de son formateur.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────────────────────┬───────────────┐
// -- │ titre                    │ formateur     │
// -- ├──────────────────────────┼───────────────┤
// -- │ Maîtriser la POO en PHP  │ Sara El Fassi │
// -- │ SQL pour développeurs    │ Youssef Ouali │
// -- │ Laravel de zéro à héros  │ Sara El Fassi │
// -- │ ...                      │ ...           │
// -- └──────────────────────────┴───────────────┘


// -- EX-03
// -- Afficher les leçons avec le titre du module ET le titre de la formation.
// -- 💡 3 tables : lecons → modules → formations
// --
// -- Ta requête :


// -- Exemple de résultat (extrait) :
// -- ┌───────────────────────────┬──────────────────────────┬─────────────────────────┐
// -- │ lecon                     │ module                   │ formation               │
// -- ├───────────────────────────┼──────────────────────────┼─────────────────────────┤
// -- │ Qu est-ce que la POO ?   │ Introduction à la POO    │ Maîtriser la POO en PHP │
// -- │ Classes et instances      │ Introduction à la POO    │ Maîtriser la POO en PHP │
// -- │ SELECT de base            │ SELECT et filtres        │ SQL pour développeurs   │
// -- └───────────────────────────┴──────────────────────────┴─────────────────────────┘


// -- EX-04
// -- Afficher les évaluations avec prénom de l'apprenant, titre de la formation et note.
// -- Triées par note décroissante.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌────────┬──────────────────────────┬──────┐
// -- │ prenom │ titre                    │ note │
// -- ├────────┼──────────────────────────┼──────┤
// -- │ Khalid │ SQL pour développeurs    │    5 │
// -- │ Sara   │ Communication pro...     │    5 │
// -- │ Omar   │ Maîtriser la POO...      │    4 │
// -- │ ...    │ ...                      │ ...  │
// -- └────────┴──────────────────────────┴──────┘


// -- EX-05
// -- Afficher les formations avec leur catégorie ET leur catégorie parente.
// -- 💡 SELF JOIN sur categories !
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────────────────────┬────────────┬──────────────────┐
// -- │ titre                    │ categorie  │ categorie_parente │
// -- ├──────────────────────────┼────────────┼──────────────────┤
// -- │ Maîtriser la POO en PHP  │ PHP        │ Programmation    │
// -- │ SQL pour développeurs    │ SQL        │ Base de données  │
// -- │ Laravel de zéro à héros  │ Backend    │ Développement Web│
// -- └──────────────────────────┴────────────┴──────────────────┘
// ... (258lignes restantes)

// level2_intermediate.sql
// 17 Ko
// ﻿
// Aicha_elya
// aicha_elya_24786
 
// -- ============================================================
// -- SelfLearningSQL — Soutenance YouCode DWWM
// -- Exercices NIVEAU 2 : INTERMÉDIAIRE
// -- Objectif : JOIN, GROUP BY, HAVING, sous-requêtes
// -- ============================================================
// -- 📌 RÈGLE : Essaie d'écrire la requête avant de regarder
// --            l'exemple de résultat. Le résultat t'aide à vérifier.
// -- ============================================================

// -- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// -- BLOC 1 : INNER JOIN — correspondances mutuelles
// -- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// -- EX-01
// -- Afficher le nom, prénom de chaque apprenant avec le titre des formations
// -- auxquelles il est inscrit.
// -- 💡 utilisateurs → inscriptions → formations
// --
// -- Ta requête :


// -- Exemple de résultat (extrait) :
// -- ┌─────────┬────────┬─────────────────────────┐
// -- │ nom     │ prenom │ titre                   │
// -- ├─────────┼────────┼─────────────────────────┤
// -- │ Berrada │ Khalid │ Maîtriser la POO en PHP │
// -- │ Berrada │ Khalid │ SQL pour développeurs   │
// -- │ Berrada │ Khalid │ JavaScript Moderne      │
// -- │ Hamdani │ Nadia  │ Maîtriser la POO en PHP │
// -- │ ...     │ ...    │ ...                     │
// -- └─────────┴────────┴─────────────────────────┘


// -- EX-02
// -- Afficher chaque formation avec le nom complet de son formateur.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────────────────────┬───────────────┐
// -- │ titre                    │ formateur     │
// -- ├──────────────────────────┼───────────────┤
// -- │ Maîtriser la POO en PHP  │ Sara El Fassi │
// -- │ SQL pour développeurs    │ Youssef Ouali │
// -- │ Laravel de zéro à héros  │ Sara El Fassi │
// -- │ ...                      │ ...           │
// -- └──────────────────────────┴───────────────┘


// -- EX-03
// -- Afficher les leçons avec le titre du module ET le titre de la formation.
// -- 💡 3 tables : lecons → modules → formations
// --
// -- Ta requête :


// -- Exemple de résultat (extrait) :
// -- ┌───────────────────────────┬──────────────────────────┬─────────────────────────┐
// -- │ lecon                     │ module                   │ formation               │
// -- ├───────────────────────────┼──────────────────────────┼─────────────────────────┤
// -- │ Qu est-ce que la POO ?   │ Introduction à la POO    │ Maîtriser la POO en PHP │
// -- │ Classes et instances      │ Introduction à la POO    │ Maîtriser la POO en PHP │
// -- │ SELECT de base            │ SELECT et filtres        │ SQL pour développeurs   │
// -- └───────────────────────────┴──────────────────────────┴─────────────────────────┘


// -- EX-04
// -- Afficher les évaluations avec prénom de l'apprenant, titre de la formation et note.
// -- Triées par note décroissante.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌────────┬──────────────────────────┬──────┐
// -- │ prenom │ titre                    │ note │
// -- ├────────┼──────────────────────────┼──────┤
// -- │ Khalid │ SQL pour développeurs    │    5 │
// -- │ Sara   │ Communication pro...     │    5 │
// -- │ Omar   │ Maîtriser la POO...      │    4 │
// -- │ ...    │ ...                      │ ...  │
// -- └────────┴──────────────────────────┴──────┘


// -- EX-05
// -- Afficher les formations avec leur catégorie ET leur catégorie parente.
// -- 💡 SELF JOIN sur categories !
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────────────────────┬────────────┬──────────────────┐
// -- │ titre                    │ categorie  │ categorie_parente │
// -- ├──────────────────────────┼────────────┼──────────────────┤
// -- │ Maîtriser la POO en PHP  │ PHP        │ Programmation    │
// -- │ SQL pour développeurs    │ SQL        │ Base de données  │
// -- │ Laravel de zéro à héros  │ Backend    │ Développement Web│
// -- └──────────────────────────┴────────────┴──────────────────┘


// -- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// -- BLOC 2 : LEFT JOIN — enregistrements sans correspondance
// -- 🎯 Pattern jury incontournable
// -- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// -- EX-06
// -- Afficher les formations qui n'ont aucune évaluation.
// -- 💡 LEFT JOIN + IS NULL
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────────────────────────────┐
// -- │ titre                            │
// -- ├──────────────────────────────────┤
// -- │ Docker & Déploiement             │
// -- │ Algorithmique et Structures     │
// -- │ Bases de données relationnelles  │
// -- │ UML et Conception logicielle     │
// -- └──────────────────────────────────┘


// -- EX-07
// -- Afficher les utilisateurs apprenants sans aucune inscription.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- (0 lignes avec les données actuelles — tous les apprenants sont inscrits)
// -- ┌─────┬────────┐
// -- │ nom │ prenom │
// -- └─────┴────────┘


// -- EX-08
// -- Afficher les catégories sans aucune formation associée.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────┐
// -- │ nom      │
// -- ├──────────┤
// -- │ NoSQL    │
// -- └──────────┘


// -- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// -- BLOC 3 : GROUP BY + HAVING
// -- 🎯 Les patterns les plus testés en jury
// -- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// -- EX-09
// -- 🎯 PATTERN JURY : La formation avec le plus d'inscrits.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────────────────────┬────────────┐
// -- │ titre                    │ nb_inscrits│
// -- ├──────────────────────────┼────────────┤
// -- │ Maîtriser la POO en PHP  │          5 │
// -- └──────────────────────────┴────────────┘


// -- EX-10
// -- Nombre d'inscriptions par statut (en_cours, termine, abandonne).
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌───────────┬────────┐
// -- │ statut    │ nombre │
// -- ├───────────┼────────┤
// -- │ abandonne │      2 │
// -- │ en_cours  │     16 │
// -- │ termine   │      9 │
// -- └───────────┴────────┘


// -- EX-11
// -- Formations ayant plus de 2 inscrits.
// -- 💡 HAVING — pas WHERE !
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────────────────────┬────┐
// -- │ titre                    │ nb │
// -- ├──────────────────────────┼────┤
// -- │ Maîtriser la POO en PHP  │  5 │
// -- │ SQL pour développeurs    │  5 │
// -- │ Laravel de zéro à héros  │  4 │
// -- │ JavaScript Moderne       │  3 │
// -- └──────────────────────────┴────┘


// -- EX-12
// -- 🎯 PATTERN JURY : TOP 3 formations les mieux notées.
// -- Afficher titre, note moyenne et nombre d'avis.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────────────────────┬──────────┬─────────┐
// -- │ titre                    │ note_moy │ nb_avis │
// -- ├──────────────────────────┼──────────┼─────────┤
// -- │ SQL pour développeurs    │     4.60 │       5 │
// -- │ Communication pro...     │     5.00 │       1 │
// -- │ Maîtriser la POO en PHP  │     4.00 │       1 │
// -- └──────────────────────────┴──────────┴─────────┘


// -- EX-13
// -- Chiffre d'affaires total par formateur (paiements validés).
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌───────────────┬──────────┐
// -- │ formateur     │ ca_total │
// -- ├───────────────┼──────────┤
// -- │ Sara El Fassi │  2394.00 │
// -- │ Youssef Ouali │  1593.00 │
// -- └───────────────┴──────────┘


// -- EX-14
// -- Apprenants avec plus de 2 inscriptions en cours.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌─────────┬────────┬─────────────────┐
// -- │ nom     │ prenom │ nb_inscriptions │
// -- ├─────────┼────────┼─────────────────┤
// -- │ Berrada │ Khalid │               3 │
// -- │ Kettani │ Ilyas  │               3 │
// -- └─────────┴────────┴─────────────────┘


// -- EX-15
// -- Total des paiements par méthode de paiement.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────┬────────┬──────────┐
// -- │ methode  │ nombre │ total    │
// -- ├──────────┼────────┼──────────┤
// -- │ carte    │     18 │ 4697.00  │
// -- │ virement │      7 │ 1747.00  │
// -- │ cash     │      2 │  398.00  │
// -- │ gratuit  │      1 │    0.00  │
// -- └──────────┴────────┴──────────┘


// -- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// -- BLOC 4 : Sous-requêtes
// -- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// -- EX-16
// -- Formations dont le prix est supérieur au prix moyen de toutes les formations.
// --
// -- Ta requête : 


// -- Exemple de résultat :
// -- ┌──────────────────────────┬────────┐
// -- │ titre                    │ prix   │
// -- ├──────────────────────────┼────────┤
// -- │ Docker & Déploiement     │ 399.00 │
// -- │ Laravel de zéro à héros  │ 349.00 │
// -- │ Maîtriser la POO en PHP  │ 299.00 │
// -- └──────────────────────────┴────────┘
// -- (prix_moyen ≈ 247.67)


// -- EX-17
// -- Utilisateurs inscrits à 'SQL pour développeurs' — sans JOIN.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌─────────┬────────┐
// -- │ nom     │ prenom │
// -- ├─────────┼────────┤
// -- │ Berrada │ Khalid │
// -- │ Tazi    │ Omar   │
// -- │ Lahlou  │ Ines   │
// -- │ Moussaoui│ Hamza │
// -- │ Kettani │ Ilyas  │
// -- └─────────┴────────┘


// -- EX-18
// -- Formations sans aucun apprenant ayant abandonné.
// -- 💡 Deux approches possibles : NOT IN ou LEFT JOIN + IS NULL
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────────────────────────────┐
// -- │ titre                            │
// -- ├──────────────────────────────────┤
// -- │ SQL pour développeurs            │
// -- │ JavaScript Moderne               │
// -- │ Docker & Déploiement             │
// -- │ HTML & CSS Avancé                │
// -- │ Algorithmique et Structures      │
// -- │ Communication professionnelle    │
// -- │ UML et Conception logicielle     │
// -- └──────────────────────────────────┘


// -- EX-19
// -- Catégories racines ayant au moins 2 sous-catégories.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌──────────────────┬────────────────────┐
// -- │ nom              │ nb_sous_categories │
// -- ├──────────────────┼────────────────────┤
// -- │ Développement Web│                  2 │
// -- │ Base de données  │                  2 │
// -- │ Programmation    │                  2 │
// -- └──────────────────┴────────────────────┘


// -- EX-20
// -- Formateur avec le plus grand chiffre d'affaires.
// --
// -- Ta requête :


// -- Exemple de résultat :
// -- ┌───────────────┬──────────┐
// -- │ formateur     │ ca       │
// -- ├───────────────┼──────────┤
// -- │ Sara El Fassi │  2394.00 │
// -- └───────────────┴──────────┘
// level2_intermediate.sql
// 17 Ko