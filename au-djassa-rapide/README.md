# Au djassa rapide : guide du projet React

Mini marketplace de téléphones entre particuliers · Version 1 · Décembre 2026

## 1. README

**Au djassa rapide** est une place de marché pour acheter et vendre des téléphones entre particuliers, en FCFA. Il n’y a pas de paiement en ligne : l’acheteur et le vendeur se contactent par WhatsApp ou par appel, puis règlent la vente en main propre.

### Fonctions

- Accueil avec les annonces de la plus récente à la plus ancienne, 8 par page, avec numéros de page.
- Carte d’annonce : photo et prix, puis nom et stockage, puis état et lieu, puis « Il y a 1 h ».
- Page détail : galerie, description, bouton WhatsApp (message prérempli) et bouton Appeler.
- Recherche par mot-clé et filtres : marque, stockage, état, prix min et max, lieu.
- Inscription et connexion avec un email ou un numéro de téléphone, plus un mot de passe.
- Compte vendeur : annonces publiées, annonces vendues, modifier, supprimer, marquer vendu.
- Publication : 8 photos maximum, marque, état et description obligatoires.

### Technologies

| Rôle | Outil |
| --- | --- |
| Interface | React + JSX, construit avec Vite |
| Navigation | React Router |
| Back-end, comptes, base de données | Supabase (PostgreSQL) |
| Photos | Supabase Storage |
| Hébergement | Vercel ou Netlify (offre gratuite) |

Le langage est JavaScript partout. TypeScript pourra venir plus tard.

### Installation

```bash
npm create vite@latest au-djassa-rapide -- --template react
cd au-djassa-rapide
npm install react-router-dom @supabase/supabase-js
npm run dev
```

### Variables d’environnement

Créez un fichier `.env` à la racine (ne le publiez jamais sur GitHub) :

```bash
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_publique
```

### Scripts

| Commande | Effet |
| --- | --- |
| `npm run dev` | Lance le site en local |
| `npm run build` | Prépare la version à publier |
| `npm run preview` | Teste la version préparée |

## 2. Structure des fichiers

```text
au-djassa-rapide/
├── .env
├── .gitignore
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── lib/
    │   ├── supabase.js
    │   └── helpers.js
    ├── context/
    │   └── AuthContext.jsx
    ├── hooks/
    │   ├── useAds.js
    │   └── useMyAds.js
    ├── components/
    │   ├── Header.jsx
    │   ├── SearchBar.jsx
    │   ├── AdCard.jsx
    │   ├── AdGrid.jsx
    │   ├── Pagination.jsx
    │   ├── PhotoPicker.jsx
    │   ├── ContactButtons.jsx
    │   └── RequireAuth.jsx
    └── pages/
        ├── Home.jsx
        ├── AdDetail.jsx
        ├── SignIn.jsx
        ├── SignUp.jsx
        ├── Account.jsx
        ├── AdForm.jsx
        └── NotFound.jsx
```

## 3. Rôle de chaque fichier

| Fichier | Rôle |
| --- | --- |
| `main.jsx` | Point d’entrée. Entoure l’application de `BrowserRouter` et `AuthProvider`. |
| `App.jsx` | Déclare toutes les routes de l’application. |
| `lib/supabase.js` | Crée le client Supabase, utilisé partout. |
| `lib/helpers.js` | Fonctions utiles : prix en FCFA, « Il y a 1 h », lien WhatsApp. |
| `context/AuthContext.jsx` | Garde l’utilisateur connecté et son profil. Fournit `signIn`, `signUp`, `signOut`. |
| `hooks/useAds.js` | Charge les annonces de l’accueil avec recherche, filtres et pagination. |
| `hooks/useMyAds.js` | Charge les annonces du vendeur connecté, publiées ou vendues. |
| `components/Header.jsx` | Logo, boutons Se connecter, Créer un compte, Mon compte, Déconnexion. |
| `components/SearchBar.jsx` | Champ de recherche et panneau de filtres. |
| `components/AdCard.jsx` | Carte d’annonce (photo, prix, nom, stockage, état, lieu, date). |
| `components/AdGrid.jsx` | Grille de cartes. |
| `components/Pagination.jsx` | Précédent, 1, 2, 3, Suivant. |
| `components/PhotoPicker.jsx` | Choix des photos (8 maximum), aperçu et suppression. |
| `components/ContactButtons.jsx` | Boutons WhatsApp et Appeler. |
| `components/RequireAuth.jsx` | Renvoie vers `/connexion` si l’utilisateur n’est pas connecté. |
| `pages/Home.jsx` | Page d’accueil. |
| `pages/AdDetail.jsx` | Détail d’une annonce. |
| `pages/SignIn.jsx` et `SignUp.jsx` | Connexion et inscription. |
| `pages/Account.jsx` | Espace vendeur avec onglets Publiées et Vendues. |
| `pages/AdForm.jsx` | Formulaire de publication et de modification (même écran). |
| `pages/NotFound.jsx` | Page introuvable. |

## 4. Routes de l’application (navigation)

| Route | Page | Accès |
| --- | --- | --- |
| `/` | Accueil, annonces récentes | Public |
| `/?page=2` | Accueil, page 2 | Public |
| `/?q=iphone&marque=Samsung&stockage=128 Go&etat=Neuf&min=50000&max=150000&lieu=Bouaké` | Accueil avec recherche et filtres | Public |
| `/annonce/:id` | Détail d’une annonce | Public |
| `/connexion` | Se connecter | Public |
| `/inscription` | Créer un compte | Public |
| `/compte` | Espace vendeur (`?onglet=vendues` pour les vendues) | Connecté |
| `/publier` | Publier une annonce | Connecté |
| `/modifier/:id` | Modifier une annonce | Connecté, propriétaire |
| `*` | Page introuvable | Public |

Les filtres sont dans l’adresse de la page : un acheteur peut copier le lien d’une recherche et l’envoyer sur WhatsApp.

### Déclaration dans `App.jsx`

```jsx
import { Routes, Route } from 'react-router-dom'

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/annonce/:id' element={<AdDetail />} />
        <Route path='/connexion' element={<SignIn />} />
        <Route path='/inscription' element={<SignUp />} />
        <Route element={<RequireAuth />}>
          <Route path='/compte' element={<Account />} />
          <Route path='/publier' element={<AdForm />} />
          <Route path='/modifier/:id' element={<AdForm />} />
        </Route>
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>
  )
}
```

## 5. Routes API (côté serveur)

Avec Supabase, vous n’écrivez pas ces routes : chaque ligne correspond à un appel du client Supabase. Si plus tard vous créez votre propre serveur Node.js avec Express, ce sont les routes à écrire.

| Méthode | Route | Rôle | Accès |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Créer un compte | Public |
| POST | `/api/auth/login` | Se connecter | Public |
| POST | `/api/auth/logout` | Se déconnecter | Connecté |
| GET | `/api/me` | Profil de l’utilisateur connecté | Connecté |
| GET | `/api/ads?page=&q=&marque=&stockage=&etat=&min=&max=&lieu=` | Liste paginée, du plus récent au plus ancien | Public |
| GET | `/api/ads/:id` | Détail d’une annonce | Public |
| POST | `/api/ads` | Publier une annonce | Connecté |
| PUT | `/api/ads/:id` | Modifier son annonce | Propriétaire |
| PATCH | `/api/ads/:id/status` | Marquer vendu ou remettre en vente | Propriétaire |
| DELETE | `/api/ads/:id` | Supprimer son annonce | Propriétaire |
| GET | `/api/me/ads?status=published` | Mes annonces publiées (ou `sold`) | Connecté |
| POST | `/api/ads/:id/photos` | Ajouter une photo (8 maximum) | Propriétaire |
| DELETE | `/api/ads/:id/photos/:photoId` | Retirer une photo | Propriétaire |

## 6. Base de données (Supabase, SQL)

Dans Supabase, ouvrez **SQL Editor** et exécutez ce script.

```sql
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null,
  whatsapp text not null,
  call_number text,
  created_at timestamptz default now()
);

create table ads (
  id bigint generated always as identity primary key,
  owner_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  brand text not null check (brand in ('Samsung','iPhone','Tecno','Infinix','Autre')),
  storage text not null,
  condition text not null check (condition in ('Neuf','Comme neuf','Occasion')),
  price integer not null check (price >= 1000),
  location text not null,
  description text not null check (char_length(description) >= 15),
  show_call_number boolean not null default false,
  status text not null default 'published' check (status in ('published','sold')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table ad_photos (
  id bigint generated always as identity primary key,
  ad_id bigint not null references ads(id) on delete cascade,
  url text not null,
  position smallint not null default 0
);

-- 8 photos maximum par annonce
create function check_photo_limit() returns trigger as $$
begin
  if (select count(*) from ad_photos where ad_id = new.ad_id) >= 8 then
    raise exception 'Maximum 8 photos par annonce';
  end if;
  return new;
end;
$$ language plpgsql;

create trigger photo_limit before insert on ad_photos
  for each row execute function check_photo_limit();
```

### Sécurité : qui a le droit de faire quoi

```sql
alter table profiles enable row level security;
alter table ads enable row level security;
alter table ad_photos enable row level security;

create policy profiles_read on profiles for select using (true);
create policy profiles_own on profiles for all using (auth.uid() = id) with check (auth.uid() = id);

create policy ads_read on ads for select using (true);
create policy ads_owner_write on ads for all
  using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy photos_read on ad_photos for select using (true);
create policy photos_owner_write on ad_photos for all
  using (exists (select 1 from ads where ads.id = ad_id and ads.owner_id = auth.uid()))
  with check (exists (select 1 from ads where ads.id = ad_id and ads.owner_id = auth.uid()));
```

Résultat : tout le monde peut lire les annonces, mais seul le vendeur peut modifier ou supprimer les siennes.

Pour les photos, créez dans **Storage** un bucket public nommé `ad-photos`. Rangez chaque photo dans `ad-photos/{id_utilisateur}/{id_annonce}/{numéro}.jpg`.

## 7. Code des fichiers clés

### `src/lib/supabase.js`

```js
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)
```

### `src/lib/helpers.js`

```js
export const formatPrice = (n) => Number(n).toLocaleString('fr-FR') + ' FCFA'

export const toIntl = (n) => {
  const d = String(n).replace(/[^0-9]/g, '')
  return d.length === 10 ? '225' + d : d
}

export const whatsappLink = (number, title) =>
  'https://wa.me/' + toIntl(number) + '?text=' +
  encodeURIComponent('Bonjour, cet article est-il toujours disponible ? (' + title + ')')

export function timeAgo(date) {
  const min = Math.floor((Date.now() - new Date(date)) / 60000)
  if (min < 1) return 'À l’instant'
  if (min < 60) return 'Il y a ' + min + ' min'
  const h = Math.floor(min / 60)
  if (h < 24) return 'Il y a ' + h + ' h'
  return 'Il y a ' + Math.floor(h / 24) + ' j'
}
```

### `src/hooks/useAds.js` (accueil, recherche, pagination)

```js
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const PAGE_SIZE = 8

export function useAds(params) {
  const [ads, setAds] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const page = Number(params.get('page') || 1)

  useEffect(() => {
    async function load() {
      setLoading(true)
      let query = supabase
        .from('ads')
        .select('*, ad_photos(url, position), profiles(name, whatsapp, call_number)', { count: 'exact' })
        .eq('status', 'published')
        .order('created_at', { ascending: false })
        .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1)

      const q = params.get('q')
      if (q) query = query.or('title.ilike.%' + q + '%,location.ilike.%' + q + '%')
      if (params.get('marque')) query = query.eq('brand', params.get('marque'))
      if (params.get('stockage')) query = query.eq('storage', params.get('stockage'))
      if (params.get('etat')) query = query.eq('condition', params.get('etat'))
      if (params.get('min')) query = query.gte('price', params.get('min'))
      if (params.get('max')) query = query.lte('price', params.get('max'))
      if (params.get('lieu')) query = query.ilike('location', '%' + params.get('lieu') + '%')

      const { data, count } = await query
      setAds(data || [])
      setTotal(count || 0)
      setLoading(false)
    }
    load()
  }, [params.toString()])

  return { ads, loading, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}
```

### `src/components/RequireAuth.jsx`

```jsx
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RequireAuth() {
  const { user, loading } = useAuth()
  if (loading) return null
  return user ? <Outlet /> : <Navigate to='/connexion' replace />
}
```

### `src/components/AdCard.jsx`

```jsx
import { Link } from 'react-router-dom'
import { formatPrice, timeAgo } from '../lib/helpers'

export default function AdCard({ ad }) {
  const photo = ad.ad_photos?.sort((a, b) => a.position - b.position)[0]?.url
  return (
    <Link to={'/annonce/' + ad.id} className='card'>
      <div className='photo'>
        {photo ? <img src={photo} alt={ad.title} /> : <span>📱</span>}
        <span className='price'>{formatPrice(ad.price)}</span>
      </div>
      <h2>{ad.title} · {ad.storage}</h2>
      <p>{ad.condition} · {ad.location}</p>
      <p className='time'>{timeAgo(ad.created_at)}</p>
    </Link>
  )
}
```

## 8. Règles métier

- **Photos** : 1 minimum, 8 maximum. Réduisez chaque photo (900 pixels de large) avant l’envoi pour économiser la data.
- **Obligatoire à la publication** : photo, nom, marque, stockage, état, prix, lieu, description (15 caractères minimum).
- **Contact** : le bouton WhatsApp utilise le numéro WhatsApp du vendeur. Le bouton Appeler utilise le numéro d’appel s’il est affiché, sinon le numéro WhatsApp.
- **Message WhatsApp** : « Bonjour, cet article est-il toujours disponible ? (nom du téléphone) ».
- **Annonce vendue** : elle disparaît de l’accueil et passe dans l’onglet Vendues du compte.
- **Modifier** : la date de publication ne change pas, l’annonce garde sa place.
- **Suppression** : demander une confirmation avant d’effacer.
- **Paiement** : aucun paiement sur le site. Rappeler à l’acheteur de vérifier le téléphone avant de payer.

## 9. Points d’attention

- **Connexion par numéro de téléphone** : l’envoi de SMS demande un fournisseur (souvent payant). Pour commencer, utilisez l’email, ou transformez le numéro en identifiant interne du type `0700000000@au-djassa.local`.
- **Mots de passe** : ne les stockez jamais vous-même, laissez Supabase s’en charger.
- **Clés** : la clé `anon` peut être dans le front, jamais la clé `service_role`.
- **Fausses annonces** : prévoyez plus tard un bouton Signaler et la vérification du numéro par code.
- **Connexion lente** : compressez les photos et limitez la liste à 8 annonces par page.
