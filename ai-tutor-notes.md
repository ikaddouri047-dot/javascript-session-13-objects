# AI Tutor Notes: Session 13

## 1. Ma question à l'IA

Dans mon exercice 3, j'ai utilisé `console.log()` dans la méthode `getTotal` au lieu de `return`.

Le résultat 75 s'affiche dans la console, mais lorsque je stocke le résultat de `order.getTotal()` dans une variable `total`, j'obtiens `undefined`.

Pourquoi cela se produit-il ? Quelle est la différence entre `console.log()` et `return` ?

## 2. Résumé de la réponse de l'IA

`console.log()` affiche une valeur dans la console, mais ne la retourne pas.

`return` renvoie une valeur à l'endroit où la fonction a été appelée.

Sans instruction `return`, une fonction retourne `undefined`.

## 3. Ma correction personnelle

J'ai remplacé `console.log()` par `return` dans la méthode `getTotal`.

J'ai testé le programme avec un prix de 25 et une quantité de 3. Le résultat obtenu est 75.

## 4. Ce que j'ai appris

J'ai appris la différence entre `console.log()` et `return`.

J'ai aussi compris que `this` permet d'accéder aux propriétés de l'objet courant, comme `this.price` et `this.quantity`.

## 5. Questions de réflexion orale

### 1. Quel problème ce programme résout-il ?

Il permet de calculer le prix total d'une commande.

### 2. Quelles sont ses entrées ?

Le prix et la quantité.

### 3. Quelles sont ses sorties ?

Le prix total, par exemple 75.

### 4. Comment l'utilisateur interagit-il avec lui ?

Il donne un prix et une quantité à la fonction.

### 5. Qu'est-ce qui pourrait mal fonctionner ?

Si le prix ou la quantité sont incorrects ou manquants, le résultat peut être incorrect.

### 6. Comment peux-tu le tester ?

En appelant la fonction avec 25 et 3. Le résultat attendu est 75.