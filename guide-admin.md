# Guide d'administration rapide

## Pages & structure
- `index.html` : page d’accueil (hero, À propos, catalogue filtrable, philosophie, horaires, formulaire).
- `product.html` : gabarit fiche produit (`product.html?slug=relax`).
- `cart.html` : panier complet (modification quantités, suppression).
- `checkout.html` : paiement / confirmation.
- `menu.html` : version imprimable du menu + lien vers `assets/menu.pdf`.
- Tous les fichiers incluent le même header/fixer + mini-panier.

## Modifier textes & styles
- Contenu : éditer directement les sections dans chaque fichier HTML (`id` explicites).
- Palette / typographies : `styles.css` (variables dans `:root`).
- Pour ajouter une nouvelle section, conservez les classes existantes (`section-heading`, `btn`, etc.) pour rester cohérent.

## Produits (script.js)
1. Dans `products` (haut du fichier), dupliquez un objet.
2. Renseignez `name`, `price`, `description`, `ingredients`, `usage`, `category`.
3. Le script génère automatiquement le `slug` et `price_value` : aucune action supplémentaire.
4. Optionnel : ajoutez le `slug` à `FEATURED_SLUGS` pour l’afficher dans la section « Produits mis en avant ».
5. Chaque carte, fiche produit et panier se mettront à jour automatiquement.

## Panier & mini-cart
- Stockage côté navigateur via `localStorage` (`larbre_cart_v1`).
- Fonctions utiles : `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart` (toutes dans `script.js`).
- Le mini-panier (`.mini-cart`) se met à jour via `renderMiniCart()` et se déclenche avec le bouton 🧺 dans l’en-tête.
- Pour changer la logique de livraison/frais, adaptez la partie `renderCartPage()` (calcul du shipping) et/ou `renderCheckout()`.

## Checkout / Paiement
- Formulaire de checkout (fichier `checkout.html`) appelle `renderCheckout()` pour afficher le récapitulatif.
- Mode par défaut « Simulé » : un toast + carte de confirmation s’affichent et un log `email:send` apparaît dans la console (à remplacer par votre service).
- Mode « Stripe / PayPal » : le bouton exécute un `fetch('/create-checkout-session')`. Il faut fournir une fonction serveur qui renvoie `{ url: 'https://checkout.stripe.com/...'} `.

### Brancher Stripe (exemple Node/Express)
```js
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.post('/create-checkout-session', async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: req.body.cart.map(item => ({
      price_data: {
        currency: 'eur',
        product_data: { name: item.name },
        unit_amount: Math.round(item.price * 100)
      },
      quantity: item.qty
    })),
    success_url: 'https://votre-domaine/checkout.html?status=success',
    cancel_url: 'https://votre-domaine/cart.html'
  });
  res.json({ url: session.url });
});
```
- Déployer ce code dans une fonction Netlify/Vercel ou serveur Express (Node 18+).
- Variables d’environnement à prévoir : `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY` (côté client si vous utilisez Stripe.js plus tard).
- Ne jamais exposer la clé secrète dans les fichiers frontend.

## Tests & QA
- **Desktop + mobile** : vérifier l’ajout au panier, l’overlay mini-cart, la page panier, la mise à jour des quantités, puis le checkout.
- **Persistance** : recharger la page pour confirmer que le panier reste intact (localStorage).
- **Mode simulation** : soumettre le formulaire checkout en « Simulé » → confirmation affichée et panier vidé.
- **Mode Stripe** : tester uniquement après configuration du endpoint serveur (réponse JSON `{ url }`).
- Accessibilité : vérifier les labels de formulaires, contrastes, navigation clavier sur les boutons +/- du panier.

## SEO & métadonnées
- `index.html` contient les balises Open Graph + JSON-LD (LocalBusiness + Product). Mettre à jour l’adresse et l’URL finale avant mise en ligne.
- `product.html` met à jour dynamiquement `title` et `meta description` selon le `slug`.

## Mise en ligne
- Site 100% statique : hébergement Netlify, Vercel, GitHub Pages ou serveur Apache/Nginx.
- Prévoir une fonction serverless pour Stripe si paiement réel.
- Avant déploiement, lancer un audit Lighthouse (Chrome) pour performance/accessibilité.

## Sauvegarde
- Fichiers critiques : `index.html`, `product.html`, `cart.html`, `checkout.html`, `menu.html`, `styles.css`, `script.js`, `assets/`, `guide-admin.md`.
- Versionnez le tout (Git) pour suivre les modifications.
