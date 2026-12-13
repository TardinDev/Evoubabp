export interface BlogArticle {
  slug: string
  title: string
  summary: string
  date: string
  readingTime: string
  keywords: string
  metaDescription: string
  content: string
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "ia-detection-maladies-poules-pondeuses",
    title: "Détecter les maladies des poules pondeuses avec l'IA : la vision par ordinateur au poulailler",
    summary: "Comment une caméra et un modèle de vision par ordinateur repèrent une poule malade avant que la maladie gagne tout le bâtiment. Le projet d'IA que je développe pour les élevages de pondeuses.",
    date: "2026-12-13",
    readingTime: "8 min",
    keywords: "IA élevage poules, détection maladies volailles, vision par ordinateur agriculture, IA poules pondeuses, IA agriculture Afrique, IA aviculture Gabon, intelligence artificielle élevage",
    metaDescription: "Une IA qui repère les poules malades dans un élevage de pondeuses grâce à la vision par ordinateur : fonctionnement, données, matériel et limites.",
    content: `## Le problème : une maladie repérée trop tard

Dans un bâtiment de plusieurs centaines ou milliers de pondeuses, l'éleveur ne peut pas observer chaque poule toute la journée. Une poule malade se cache souvent dans le groupe. Quand les premiers signes deviennent évidents, d'autres poules sont parfois déjà contaminées, la ponte baisse et les pertes s'accumulent.

Le projet que je développe part de ce constat : **une caméra regarde en continu, l'éleveur reçoit une alerte dès qu'une poule se comporte de façon anormale.** Il isole l'animal et appelle le vétérinaire plus tôt.

## Ce qu'une caméra peut voir

Beaucoup de signes d'une poule malade sont visibles à l'œil, donc à la caméra :

- **La posture** : poule en boule, tête rentrée, ailes tombantes, plumes ébouriffées.
- **L'activité** : une poule qui reste immobile dans un coin, ne va plus à la mangeoire ni à l'abreuvoir.
- **L'isolement** : une poule qui se tient à l'écart du groupe.
- **L'apparence** : crête pâle ou foncée, yeux fermés ou gonflés.

L'IA ne pose pas de diagnostic. Elle signale une poule qui sort de la normale, et l'éleveur ou le vétérinaire décide.

## Comment fonctionne l'IA

### 1. Repérer chaque poule sur l'image

Un premier modèle de **détection d'objets** encadre chaque poule visible sur l'image. Je pars d'un modèle déjà entraîné sur des millions d'images, puis je l'adapte avec des photos prises dans de vrais poulaillers. Cette technique, l'apprentissage par transfert, demande beaucoup moins de données qu'un modèle créé de zéro.

### 2. Suivre chaque poule dans le temps

Un algorithme de **suivi** attribue un numéro à chaque poule d'une image à l'autre. On peut alors mesurer combien de temps elle reste immobile, si elle va manger, si elle s'éloigne du groupe.

### 3. Classer la posture et le comportement

Un second modèle classe la posture de chaque poule : normale ou suspecte. Combinée au suivi, cette information donne un score d'alerte. Une poule en boule pendant quelques secondes n'a rien d'inquiétant ; immobile et ébouriffée pendant une heure, elle déclenche une alerte.

### 4. Prévenir l'éleveur

L'alerte arrive sur le téléphone de l'éleveur avec la photo de la poule concernée et sa position dans le bâtiment.

## Le matériel : pensé pour le terrain

Beaucoup d'élevages se trouvent en zone rurale, avec une connexion internet faible ou absente. C'est le cas dans de nombreuses régions du Gabon, de Côte d'Ivoire et d'ailleurs. L'IA tourne donc **sur place**, sur un petit ordinateur de type Raspberry Pi relié à la caméra. Les images ne quittent pas le poulailler. Seule l'alerte part vers le téléphone, ce qui demande très peu de réseau.

## Les données : la vraie difficulté

Le modèle n'est bon que si ses exemples le sont. Il faut :

- des **images de vrais poulaillers**, avec leur lumière, leur poussière et leurs angles de caméra ;
- des **annotations** : sur chaque image, quelles poules sont normales et lesquelles présentent des signes suspects ;
- la **validation d'un vétérinaire**, pour que les exemples de poules malades soient fiables.

Je mesure ensuite le modèle sur des images qu'il n'a jamais vues, avec deux chiffres : la part des poules malades qu'il repère (le rappel) et la part de ses alertes qui sont justes (la précision). Trop de fausses alertes, et l'éleveur arrête de les regarder.

## Où en est le projet

Le projet est en cours de développement. J'avance étape par étape : constitution du jeu d'images, entraînement du détecteur, puis analyse du comportement.

## Et pour votre activité ?

La même approche s'applique à d'autres problèmes : compter des animaux, repérer un défaut sur une chaîne de production, surveiller une culture. Si vous avez un problème qu'une caméra pourrait voir, [décrivez-le moi](/#contact) : je vous dis si une IA peut le résoudre, et avec quelles données.`,
  },
  {
    slug: "combien-coute-une-ia-sur-mesure",
    title: "Combien coûte une IA sur mesure ? Les 5 facteurs qui font le prix",
    summary: "Le prix d'une IA dépend moins de la technologie que du problème, des données et de l'endroit où elle doit tourner. Les facteurs qui font varier le budget et comment le maîtriser.",
    date: "2026-12-12",
    readingTime: "7 min",
    keywords: "prix IA sur mesure, coût intelligence artificielle entreprise, budget projet IA, développer une IA, devis IA, IA pour PME, développeur IA freelance",
    metaDescription: "Combien coûte une IA sur mesure pour une entreprise ? Les facteurs qui font le prix (données, type de modèle, intégration) et comment réduire le budget.",
    content: `## Pourquoi il n'existe pas de prix unique

« Combien coûte une IA ? » ressemble à « combien coûte une maison ? ». Un assistant qui répond à partir de vos documents et un modèle qui repère des défauts sur une chaîne de production n'ont ni la même complexité ni le même budget. Cinq facteurs font la différence.

## 1. Le problème à résoudre

Plus le problème est précis, moins il coûte. « Repérer les factures en double » se cadre en quelques jours. « Améliorer notre service client avec l'IA » demande d'abord un travail de cadrage pour trouver la tâche exacte à automatiser.

**Conseil** : venez avec une décision que vous voulez prendre plus vite ou avec moins d'erreurs. C'est le meilleur point de départ.

## 2. Vos données

C'est souvent le premier poste de coût, et le plus sous-estimé.

- **Vos données existent et sont propres** (un historique de ventes, des photos classées) : le projet démarre vite.
- **Elles existent mais sont en désordre** : il faut les nettoyer et les organiser.
- **Elles n'existent pas** : il faut les collecter, puis les annoter à la main, image par image ou ligne par ligne.

Avant d'écrire du code, je fais un audit des données. S'il manque quelque chose, vous le savez tout de suite.

## 3. Le type d'IA

| Approche | Quand l'utiliser | Effet sur le budget |
|---|---|---|
| Brancher un modèle existant (Claude, GPT…) | Assistant, résumé, extraction de texte | Le plus rapide à mettre en place, avec un coût d'usage mensuel |
| Adapter un modèle pré-entraîné | Reconnaissance d'images, classification | Intermédiaire, demande quelques centaines d'exemples |
| Entraîner un modèle dédié | Problème très spécifique, données particulières | Plus long, demande plus de données |

La plupart des projets se situent dans les deux premières lignes. Adapter un modèle déjà entraîné coûte beaucoup moins cher que de partir de zéro.

## 4. L'endroit où l'IA tourne

- **Sur un serveur** : le cas le plus simple, avec un coût d'hébergement mensuel.
- **Sur le téléphone** : l'IA fonctionne hors ligne, mais le modèle doit être allégé.
- **Sur un boîtier sur le terrain** (Raspberry Pi, carte ESP32) : idéal sans internet, avec un coût de matériel à prévoir.

## 5. L'application autour

Une IA seule ne sert à rien : il faut une interface pour l'utiliser. Un simple tableau de bord coûte moins qu'une application mobile publiée sur les stores avec comptes utilisateurs et paiement. C'est souvent cette partie, et non le modèle, qui représente le plus gros du travail.

## Comment maîtriser le budget

1. **Commencer par un prototype.** Un premier modèle, mesuré sur vos vraies données, vous montre ce que l'IA peut faire avant d'investir dans le produit complet.
2. **Réutiliser l'existant.** Partir d'un modèle pré-entraîné plutôt que de tout réinventer.
3. **Limiter le premier périmètre.** Une seule tâche bien faite, puis on élargit.
4. **Prévoir le suivi.** Une IA perd en précision quand la réalité change. Un suivi en production évite les mauvaises surprises.

## Obtenir une estimation

Je travaille à distance avec des entreprises au Gabon, en Côte d'Ivoire, au Canada, aux États-Unis et en France. [Décrivez votre projet](/#contact) : le problème, les données dont vous disposez et vos délais. Je vous envoie une estimation après un premier échange.`,
  },
  {
    slug: "application-mobile-gabon-cote-divoire",
    title: "Créer une application mobile au Gabon et en Côte d'Ivoire : Mobile Money, réseau et IA",
    summary: "Paiement par Mobile Money, réseau instable, téléphones Android d'entrée de gamme : ce qu'il faut prévoir pour une application mobile qui marche au Gabon et en Côte d'Ivoire, avec des exemples de projets réels.",
    date: "2026-12-11",
    readingTime: "8 min",
    keywords: "développeur application mobile Gabon, créer application Côte d'Ivoire, développeur Libreville, application Mobile Money, Airtel Money intégration, Orange Money API, développeur React Native Afrique, application hors ligne",
    metaDescription: "Développer une application mobile pour le Gabon ou la Côte d'Ivoire : intégrer Mobile Money, gérer le réseau instable, fonctionner hors ligne. Exemples concrets.",
    content: `## Une application pensée pour ses utilisateurs

Une application qui marche bien à Paris ou à Montréal peut échouer à Libreville ou à Abidjan. Les utilisateurs paient autrement, le réseau se comporte autrement, les téléphones ne sont pas les mêmes. Voici ce que je prends en compte dans chaque projet pour l'Afrique francophone.

## 1. Le paiement : Mobile Money d'abord

Beaucoup d'utilisateurs n'ont pas de carte bancaire, ou ne l'utilisent pas en ligne. Ils paient avec leur téléphone : **Airtel Money** et **Moov Money** au Gabon, **Orange Money**, **MTN MoMo**, **Wave** et **Moov Money** en Côte d'Ivoire.

Pour intégrer ces opérateurs, je passe par des agrégateurs comme **CinetPay**, **FedaPay** ou **Flutterwave** : une seule intégration couvre plusieurs opérateurs et plusieurs pays. Les points à soigner :

- la **confirmation par webhook**, pour valider le paiement côté serveur et jamais sur la seule parole de l'application ;
- l'**idempotence**, pour ne jamais débiter deux fois si l'utilisateur appuie deux fois ;
- un **parcours clair** quand le paiement reste en attente de validation sur le téléphone.

Pour la diaspora en Europe ou en Amérique du Nord, j'ajoute la carte bancaire via Stripe dans la même application.

## 2. Le réseau : prévoir la coupure

Le réseau mobile peut être lent ou couper. Une application doit le supporter :

- **Mode hors ligne** : les données consultées restent disponibles sans connexion, et les actions se synchronisent au retour du réseau.
- **Images allégées** : formats modernes, tailles adaptées à l'écran, chargement progressif.
- **Messages d'erreur utiles** : « Pas de connexion, votre commande sera envoyée dès que le réseau revient » plutôt qu'un écran blanc.

## 3. Les téléphones : Android et économie de données

Android domine largement le marché. Je développe en **React Native avec Expo** : un seul code pour Android et iOS, mais je teste en priorité sur des téléphones Android d'entrée de gamme. Une application légère se télécharge plus vite et consomme moins de forfait.

## 4. L'IA, même sans internet

Une IA peut tourner directement sur le téléphone, sans connexion : reconnaître un produit en photo, lire un document, détecter une anomalie. C'est le même principe que [l'IA qui repère les poules malades](/blog/ia-detection-maladies-poules-pondeuses) que je développe pour les élevages : le modèle travaille sur place, seule l'alerte a besoin du réseau.

## Des exemples concrets

Quelques projets que j'ai développés pour le Gabon :

- **SoinGabUnie** : une application mobile qui centralise pharmacies, médecins, cliniques, hôpitaux et tradipraticiens au Gabon, pour trouver et réserver un soin, y compris depuis la diaspora.
- **Manioc Gabon** : une boutique en ligne de produits alimentaires locaux (manioc, plantain, produits dérivés), avec une interface d'administration sécurisée.
- **KissLBV** : une application de rencontre pour Libreville, avec géolocalisation et chat en temps réel.
- **Déclaration de naissance** : une application web qui dématérialise l'état civil, du citoyen à l'agent de mairie, avec génération de l'acte officiel en PDF.
- **BinomePay** : une application qui met en relation deux personnes dans des pays différents pour échanger des devises sans frais bancaires.

## Votre projet

Je travaille à distance avec des entreprises, des associations et des porteurs de projets au Gabon, en Côte d'Ivoire et dans toute l'Afrique francophone. [Parlez-moi de votre application](/#contact) : je vous aide à choisir les bons moyens de paiement et l'architecture adaptée à vos utilisateurs.`,
  },
  {
    slug: 'react-native-vs-flutter-2026',
    title: 'React Native vs Flutter en 2026 : le guide pour bien choisir',
    summary:
      'Comparaison technique approfondie entre React Native et Flutter : performances, DX, écosystème et cas d\'usage pour vous aider à choisir le bon framework mobile.',
    date: '2026-03-15',
    readingTime: '12 min',
    keywords:
      'React Native vs Flutter, framework mobile 2026, React Native, Flutter, développement mobile, comparaison framework',
    metaDescription:
      'React Native vs Flutter en 2026 : comparaison complète des performances, de l\'écosystème et de la DX. Guide pour choisir le meilleur framework mobile.',
    content: `## Introduction

Le choix du framework mobile est une décision cruciale pour tout projet. En 2026, **React Native** et **Flutter** restent les deux leaders incontestés du développement mobile cross-platform. Mais lequel choisir ? Ce guide compare ces deux technologies en profondeur.

## Architecture et fonctionnement

### React Native

React Native utilise un **bridge** pour communiquer entre le code JavaScript et les composants natifs. Depuis l'introduction de la **New Architecture (Fabric + TurboModules)**, les performances ont considérablement été améliorées grâce à l'interface JSI (JavaScript Interface) qui permet une communication synchrone et directe.

\`\`\`tsx
// Composant React Native avec la nouvelle architecture
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
});
\`\`\`

### Flutter

Flutter adopte une approche différente avec son **moteur de rendu Skia/Impeller**. Il dessine chaque pixel directement sur un canvas, sans passer par les composants natifs. Cela garantit une cohérence visuelle parfaite entre iOS et Android.

\`\`\`dart
// Composant Flutter équivalent
import 'package:flutter/material.dart';

class WelcomeScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Text(
          'Bienvenue',
          style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
        ),
      ),
    );
  }
}
\`\`\`

## Performances

### Benchmarks 2026

| Critère | React Native | Flutter |
|---------|-------------|---------|
| Démarrage à froid | ~800ms | ~600ms |
| Animations 60fps | Oui (Reanimated 3) | Oui (natif) |
| Taille APK de base | ~8 MB | ~12 MB |
| Consommation mémoire | Modérée | Faible |
| Rendu liste longue | Excellent (FlashList) | Excellent |

React Native a comblé une grande partie de l'écart grâce à la **New Architecture**. Les animations complexes restent toutefois légèrement plus fluides avec Flutter grâce à son rendu direct.

## Developer Experience (DX)

### Langage

- **React Native** : JavaScript / TypeScript — langage que la majorité des développeurs web connaissent déjà
- **Flutter** : Dart — langage spécifique à apprendre, mais bien conçu et type-safe

### Hot Reload

Les deux frameworks offrent un excellent **hot reload**. Flutter a historiquement eu l'avantage, mais React Native avec **Metro** et la nouvelle architecture offre désormais une expérience comparable.

### Écosystème de packages

React Native bénéficie de l'écosystème **npm** avec des centaines de milliers de packages. Flutter a un écosystème plus jeune via **pub.dev**, mais qui grandit rapidement et dont les packages sont généralement de meilleure qualité moyenne.

## Quand choisir React Native ?

- Votre équipe maîtrise déjà **React / TypeScript**
- Vous avez besoin de partager du code avec une **application web React**
- Vous souhaitez un accès facilité aux **modules natifs** existants
- Le projet nécessite une **intégration forte avec l'écosystème JavaScript** (Node.js, monorepo)

## Quand choisir Flutter ?

- Vous recherchez une **cohérence visuelle pixel-perfect** entre plateformes
- L'application a des **animations complexes** et personnalisées
- L'équipe est prête à apprendre **Dart**
- Vous ciblez aussi le **web et le desktop** avec un seul codebase

## Conclusion

En 2026, les deux frameworks sont **matures et performants**. Le choix dépend principalement de votre contexte :

- **Équipe JavaScript/React** → React Native
- **UI très personnalisée et animations** → Flutter
- **Partage de code web + mobile** → React Native

En tant que développeur React Native freelance à Paris, j'accompagne mes clients dans ce choix en fonction de leurs contraintes techniques et business.`,
  },
  {
    slug: 'api-rest-nodejs-typescript',
    title: 'Créer une API REST avec Node.js et TypeScript : guide complet',
    summary:
      'Guide complet pour créer une API REST professionnelle avec Node.js et TypeScript : architecture, validation, authentification JWT et tests.',
    date: '2026-03-10',
    readingTime: '15 min',
    keywords:
      'API REST Node.js, Node.js TypeScript tutorial, Express TypeScript, API REST, développement backend, JWT authentification',
    metaDescription:
      'Apprenez à créer une API REST robuste avec Node.js et TypeScript. Architecture, validation Zod, auth JWT, tests unitaires — guide complet pour développeurs.',
    content: `## Introduction

Créer une API REST robuste et maintenable est essentiel pour tout projet moderne. Dans ce guide, nous allons construire une API complète avec **Node.js**, **TypeScript**, **Express** et les meilleures pratiques de l'industrie.

## Architecture du projet

Une bonne architecture facilite la maintenance et l'évolution du code. Voici la structure recommandée :

\`\`\`
src/
├── config/          # Configuration (env, database)
├── controllers/     # Logique de requête/réponse
├── middlewares/      # Auth, validation, error handling
├── models/          # Modèles de données (Prisma/TypeORM)
├── routes/          # Définition des routes
├── services/        # Logique métier
├── utils/           # Utilitaires
├── validators/      # Schémas de validation (Zod)
└── app.ts           # Point d'entrée
\`\`\`

### Séparation des responsabilités

- **Controllers** : reçoivent les requêtes, appellent les services, retournent les réponses
- **Services** : contiennent la logique métier, indépendants du framework HTTP
- **Validators** : valident les données entrantes avec des schémas Zod

## Setup initial

### Installation des dépendances

\`\`\`bash
mkdir api-project && cd api-project
npm init -y
npm install express cors helmet dotenv
npm install -D typescript @types/express @types/node @types/cors tsx
npx tsc --init
\`\`\`

### Configuration TypeScript

\`\`\`json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"]
}
\`\`\`

### Point d'entrée

\`\`\`typescript
// src/app.ts
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { router } from './routes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use('/api', router);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
\`\`\`

## Validation avec Zod

**Zod** est la bibliothèque de validation de référence en TypeScript. Elle permet de définir des schémas typés qui servent à la fois de validation runtime et de types TypeScript.

\`\`\`typescript
// src/validators/userValidator.ts
import { z } from 'zod';

export const createUserSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Minimum 8 caractères'),
  name: z.string().min(2, 'Minimum 2 caractères'),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
\`\`\`

### Middleware de validation

\`\`\`typescript
// src/middlewares/validate.ts
import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

export function validate(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        error: 'Validation échouée',
        details: result.error.flatten().fieldErrors,
      });
    }
    req.body = result.data;
    next();
  };
}
\`\`\`

## Authentification JWT

L'authentification par **JSON Web Tokens** est le standard pour les APIs REST. Voici une implémentation sécurisée :

\`\`\`typescript
// src/services/authService.ts
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const JWT_SECRET = process.env.JWT_SECRET!;
const JWT_EXPIRES_IN = '24h';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function comparePassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string) {
  return jwt.verify(token, JWT_SECRET);
}
\`\`\`

### Middleware d'authentification

\`\`\`typescript
// src/middlewares/auth.ts
import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../services/authService';

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token manquant' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);
    req.userId = (payload as { userId: string }).userId;
    next();
  } catch {
    return res.status(401).json({ error: 'Token invalide' });
  }
}
\`\`\`

## Gestion d'erreurs centralisée

Un middleware d'erreur global simplifie la gestion des erreurs dans toute l'application :

\`\`\`typescript
// src/middlewares/errorHandler.ts
import { Request, Response, NextFunction } from 'express';

class AppError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  console.error('Unexpected error:', err);
  res.status(500).json({ error: 'Erreur interne du serveur' });
}

export { AppError };
\`\`\`

## Tests unitaires

Les tests sont essentiels pour garantir la fiabilité de votre API. Utilisez **Vitest** pour des tests rapides avec un excellent support TypeScript :

\`\`\`typescript
// src/services/__tests__/authService.test.ts
import { describe, it, expect } from 'vitest';
import { hashPassword, comparePassword, generateToken } from '../authService';

describe('AuthService', () => {
  it('should hash and verify password', async () => {
    const password = 'MonMotDePasse123';
    const hash = await hashPassword(password);

    expect(hash).not.toBe(password);
    expect(await comparePassword(password, hash)).toBe(true);
    expect(await comparePassword('wrong', hash)).toBe(false);
  });

  it('should generate a valid JWT token', () => {
    const token = generateToken('user-123');
    expect(token).toBeDefined();
    expect(typeof token).toBe('string');
  });
});
\`\`\`

## Conclusion

Ce guide couvre les fondamentaux d'une API REST professionnelle avec Node.js et TypeScript. Les bonnes pratiques présentées — architecture en couches, validation Zod, authentification JWT, gestion d'erreurs centralisée et tests — constituent une base solide pour n'importe quel projet backend.

En tant que développeur full-stack freelance à Paris, je conçois des APIs robustes et performantes pour mes clients. N'hésitez pas à me contacter pour vos projets.`,
  },
  {
    slug: 'architecture-react-production-patterns',
    title: 'Architecture React en production : patterns et bonnes pratiques',
    summary:
      'Les patterns et bonnes pratiques pour structurer une application React en production : organisation des dossiers, custom hooks, state management et optimisation des performances.',
    date: '2026-03-05',
    readingTime: '14 min',
    keywords:
      'architecture React, React bonnes pratiques, développeur React senior, React production, custom hooks React, state management',
    metaDescription:
      'Architecture React en production : structure de dossiers, custom hooks, state management et optimisation. Patterns utilisés par les développeurs React seniors.',
    content: `## Introduction

Passer d'un prototype React à une application en production demande une architecture réfléchie. Cet article présente les **patterns et bonnes pratiques** que j'utilise au quotidien en tant que développeur React senior.

## Structure de dossiers

La structure de dossiers est le premier élément d'architecture. Voici celle que je recommande pour les projets de taille moyenne à grande :

\`\`\`
src/
├── components/        # Composants réutilisables
│   ├── ui/           # Composants UI de base (Button, Input, Modal)
│   ├── forms/        # Composants de formulaire
│   └── layout/       # Composants de layout (Header, Footer, Sidebar)
├── features/          # Modules par fonctionnalité
│   ├── auth/         # Authentification
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types.ts
│   └── dashboard/    # Dashboard
│       ├── components/
│       ├── hooks/
│       └── types.ts
├── hooks/             # Hooks globaux
├── contexts/          # Contexts React
├── services/          # Services API
├── utils/             # Utilitaires
├── types/             # Types globaux
└── pages/             # Pages (routes)
\`\`\`

### Pourquoi cette structure ?

- **Colocation** : les fichiers liés sont proches les uns des autres
- **Feature-based** : facilite le travail en équipe et la suppression de features
- **Scalable** : fonctionne pour les petits comme les grands projets

## Custom Hooks : la clé de la réutilisabilité

Les custom hooks sont l'outil le plus puissant de React pour la réutilisabilité et la séparation des préoccupations.

### useAsync : gérer les opérations asynchrones

\`\`\`tsx
import { useState, useCallback } from 'react';

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useAsync<T>() {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(async (asyncFn: () => Promise<T>) => {
    setState({ data: null, loading: true, error: null });
    try {
      const data = await asyncFn();
      setState({ data, loading: false, error: null });
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur inconnue';
      setState({ data: null, loading: false, error: message });
      throw err;
    }
  }, []);

  return { ...state, execute };
}
\`\`\`

### useDebounce : éviter les appels excessifs

\`\`\`tsx
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

// Utilisation
function SearchComponent() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) {
      searchAPI(debouncedQuery);
    }
  }, [debouncedQuery]);

  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;
}
\`\`\`

## State Management

### Quand utiliser quoi ?

| Outil | Cas d'usage |
|-------|-------------|
| useState | État local simple |
| useReducer | État local complexe avec de multiples actions |
| Context + useReducer | État partagé entre quelques composants proches |
| Zustand | État global simple et performant |
| TanStack Query | État serveur (données API) |
| Redux Toolkit | État global complexe avec beaucoup de logique |

### Zustand : la simplicité avant tout

**Zustand** est devenu le choix privilégié pour le state management global grâce à sa simplicité :

\`\`\`tsx
import { create } from 'zustand';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));

// Utilisation dans un composant
function ProfilePage() {
  const { user, logout } = useAuthStore();

  if (!user) return null;

  return (
    <div>
      <h1>{user.name}</h1>
      <button onClick={logout}>Déconnexion</button>
    </div>
  );
}
\`\`\`

### TanStack Query : l'état serveur

Pour les données provenant d'une API, **TanStack Query** (React Query) est incontournable :

\`\`\`tsx
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => fetch('/api/users').then((res) => res.json()),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newUser: CreateUserInput) =>
      fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      }).then((res) => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}
\`\`\`

## Optimisation des performances

### React.memo : quand l'utiliser

N'utilisez \`React.memo\` que lorsqu'un composant se re-rend inutilement de manière mesurable :

\`\`\`tsx
// Bon usage : composant pur avec des props stables
const UserCard = React.memo(function UserCard({ user }: { user: User }) {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
});

// Liste virtualisée pour de grandes quantités de données
import { useVirtualizer } from '@tanstack/react-virtual';

function VirtualizedList({ items }: { items: Item[] }) {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
  });

  return (
    <div ref={parentRef} style={{ height: '400px', overflow: 'auto' }}>
      <div style={{ height: virtualizer.getTotalSize() }}>
        {virtualizer.getVirtualItems().map((virtualItem) => (
          <div key={virtualItem.key} style={{
            position: 'absolute',
            top: virtualItem.start,
            height: virtualItem.size,
          }}>
            {items[virtualItem.index].name}
          </div>
        ))}
      </div>
    </div>
  );
}
\`\`\`

### Code Splitting avec React.lazy

Le code splitting réduit le bundle initial et améliore le temps de chargement :

\`\`\`tsx
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Suspense>
  );
}
\`\`\`

## Error Boundaries

Les Error Boundaries capturent les erreurs de rendu et affichent un fallback :

\`\`\`tsx
import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback: ReactNode;
}

class ErrorBoundary extends Component<Props, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Utilisation
<ErrorBoundary fallback={<p>Une erreur est survenue</p>}>
  <UserProfile />
</ErrorBoundary>
\`\`\`

## Conclusion

Une bonne architecture React repose sur des principes simples : **colocation**, **séparation des préoccupations** via les custom hooks, **bon choix de state management** et **optimisations ciblées**. Ces patterns sont le résultat de mon expérience en production et s'adaptent à la majorité des projets.

Vous cherchez un développeur React senior à Paris pour architecturer votre application ? Contactez-moi pour en discuter.`,
  },
]
