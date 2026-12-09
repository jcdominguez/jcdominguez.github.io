window.FORMATIONS = {
  "filtres": [
    "Java",
    "Méthodologie",
    "Base de données",
    "Web"
  ],
  "formations": [
    {
      "titre": "Java et programmation orientée objet",
      "modules": [
        "Syntaxe, types et structures de contrôle",
        "Classes, objets et encapsulation",
        "Héritage, interfaces et polymorphisme",
        "Collections, génériques et streams",
        "Exceptions et gestion des erreurs"
      ],
      "sousTitre": "Fondamentaux, projets et bonnes pratiques",
      "categorie": "Java",
      "niveau": "Débutant à intermédiaire",
      "prerequis": "Bases d’algorithmique",
      "public": "Développeurs venant d’un autre langage.",
      "objectif": "Écrire des programmes Java structurés et lisibles, et maîtriser les concepts objet à travers un projet fil rouge.",
      "num": "01"
    },
    {
      "titre": "Spring Boot",
      "modules": [
        "Injection de dépendances et configuration",
        "API REST avec Spring Web",
        "Persistance avec Spring Data JPA",
        "Validation, gestion des erreurs et Spring Security",
        "Tests avec Spring Boot Test",
        "Profils, packaging, Docker et déploiement"
      ],
      "sousTitre": "Applications web, API REST et industrialisation",
      "categorie": "Java",
      "niveau": "Intermédiaire",
      "prerequis": "Java et POO",
      "public": "Développeurs Java",
      "objectif": "Concevoir, tester et déployer une API REST complète avec l’écosystème Spring.",
      "num": "02"
    },
    {
      "titre": "Jakarta EE",
      "modules": [
        "La plateforme Jakarta EE : conteneurs, composants et serveurs d’applications",
        "Servlets : cycle de vie, sessions, filtres et listeners",
        "Injection de dépendances avec CDI",
        "Couche de présentation avec Facelets (JSF)",
        "Persistance avec JPA",
        "Logique métier avec EJB : transactions et sécurité",
        "Services web SOAP et REST"
      ],
      "sousTitre": "Applications web d’entreprise, du servlet aux services web",
      "categorie": "Java",
      "niveau": "Intermédiaire",
      "prerequis": "Java et POO, bases HTTP et SQL",
      "public": "Développeurs et architectes en charge d’applications d’entreprise.",
      "objectif": "Concevoir les couches persistance, métier et web d’une application d’entreprise sur un serveur Jakarta EE.",
      "num": "03"
    },
    {
      "titre": "SQL",
      "modules": [
        "Modélisation relationnelle : MCD, MLD et normalisation",
        "Création des tables, clés et contraintes d’intégrité",
        "Insertion, modification et suppression des données",
        "Requêtes : sélection, filtres, tris et jointures",
        "Agrégations, regroupements et sous-requêtes",
        "Vues et transactions",
        "Index et optimisation des requêtes"
      ],
      "sousTitre": "MySQL, PostgreSQL",
      "categorie": "Base de données",
      "niveau": "Débutant à intermédiaire",
      "prerequis": "Aucun",
      "public": "Tous publics techniques.",
      "objectif": "Modéliser une base relationnelle et l’interroger efficacement avec SQL sur MySQL ou PostgreSQL.",
      "num": "04"
    },
    {
      "titre": "Développement web",
      "modules": [
        "HTML sémantique et accessibilité",
        "CSS : Flexbox, Grid et responsive design",
        "JavaScript : les bases du langage",
        "DOM et gestion des événements",
        "Appels d’API avec fetch",
        "Mini-projet de mise en pratique"
      ],
      "sousTitre": "HTML, CSS et JavaScript",
      "categorie": "Web",
      "niveau": "Débutant",
      "prerequis": "Aucun",
      "public": "Débutants en frontend web.",
      "objectif": "Construire des pages web accessibles et responsives, puis les rendre dynamiques avec JavaScript.",
      "num": "05"
    },
    {
      "titre": "DDD",
      "modules": [
        "Langage omniprésent et exploration du domaine (Event Storming)",
        "Bounded contexts et context mapping",
        "Entités, value objects et agrégats",
        "Repositories, services et événements de domaine",
        "Architecture hexagonale : ports et adaptateurs",
        "Mise en œuvre en Java et Spring"
      ],
      "sousTitre": "Domain-Driven Design, architecture hexagonale",
      "categorie": "Méthodologie",
      "niveau": "Avancé",
      "prerequis": "Expérience en développement objet",
      "public": "Développeurs confirmés, tech leads.",
      "objectif": "Aligner le code sur le métier et structurer une application autour de son domaine.",
      "num": "06"
    },
    {
      "titre": "Test Driven Development en Java",
      "modules": [
        "Le cycle red, green, refactor",
        "JUnit : assertions et tests paramétrés",
        "Doubles de test avec Mockito",
        "Refactoring sous filet de tests",
        "Tester du code existant",
        "Katas et pair programming"
      ],
      "sousTitre": "JUnit, Mockito, refactoring et conception pilotée par les tests",
      "categorie": "Méthodologie",
      "niveau": "Intermédiaire",
      "prerequis": "Java et POO",
      "public": "Développeurs Java.",
      "objectif": "Adopter le cycle red-green-refactor et concevoir un code testable par construction.",
      "num": "07"
    },
    {
      "titre": "Spring - Programmation réactive",
      "modules": [
        "Principes réactifs et backpressure",
        "Reactor : Mono, Flux et opérateurs",
        "Spring WebFlux : contrôleurs et routes fonctionnelles",
        "WebClient et appels non bloquants",
        "Persistance réactive avec Spring Data MongoDB",
        "Tests des flux réactifs et des API WebFlux"
      ],
      "sousTitre": "WebFlux et Reactor",
      "categorie": "Java",
      "niveau": "Avancé",
      "prerequis": "Spring Boot",
      "public": "Développeurs Spring.",
      "objectif": "Construire des services non bloquants et maîtriser les flux réactifs avec Reactor.",
      "num": "08"
    },
    {
      "titre": "NoSQL",
      "modules": [
        "Du relationnel au NoSQL : différences et cas d’usage",
        "Familles NoSQL : clé-valeur, document, colonnes larges et graphe",
        "Choix d’une base selon les besoins et les garanties attendues",
        "Intégrité des données et cohérence entre les copies",
        "MongoDB : modélisation, manipulation des données et indexation",
        "Principes de réplication et de partitionnement des données",
        "Introduction à l’exploitation, aux services managés et à la migration",
        "Panorama du Big Data : stockage avec HBase et traitements avec Spark"
      ],
      "sousTitre": "Familles de bases NoSQL, cas d’usage et MongoDB",
      "categorie": "Base de données",
      "niveau": "Intermédiaire",
      "prerequis": "Notions de bases de données",
      "public": "Personnes ayant des bases en SQL et souhaitant découvrir les bases NoSQL et leurs usages.",
      "objectif": "Comprendre les familles NoSQL, choisir selon le cas d’usage et exploiter MongoDB.",
      "num": "09"
    }
  ]
};
