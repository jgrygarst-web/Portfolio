# Portfolio — Jakub Grygar

Osobní portfolio pro [grygar.me](https://grygar.me). Postavené v Next.js (App Router),
TypeScriptu a Tailwind CSS. Česká a anglická verze sdílejí rozhraní retro počítače se světlým i tmavým režimem.

## Spuštění

```bash
npm install
npm run dev
```

Web běží na [http://localhost:3000](http://localhost:3000), anglická verze na
[http://localhost:3000/en](http://localhost:3000/en).

Produkční build:

```bash
npm run build
npm start
```

## Co web umí

- Web se otevře přímo na ploše. Úvodní okno zavře křížek, Escape, posun kolečka, přejetí prstem nahoru nebo tlačítko Otevřít plochu. Vrátí se šipkou vpravo u hodin nebo přes nabídku Start.
- Barevná ikonka monitoru u hodin otevře nastavení obrazu. Posuvník mění intenzitu řádkování CRT, které lze i úplně vypnout. Volby zůstanou v prohlížeči i po změně jazyka. Při zapnutém vysokém kontrastu se efekty vypnou.
- Ikony a nabídka Start otevírají okna. Dvojklik na titulkovou lištu přepíná velikost okna, tažením lze okno přesouvat. Na telefonu se okna otevírají přes celou plochu.
- Escape postupně zavře detail, nabídku nebo aktivní okno. Na prázdné ploše vrátí návštěvníka na úvod.
- Přímé odkazy `/#desktop`, `/#about`, `/#projects`, `/#client-web`, `/#competitions`, `/#skills` a `/#contact` fungují i na anglické cestě `/en`.
- Kontaktní formulář otevře místní e-mailový klient s připravenou zprávou. Zprávu odešle až uživatel.

- **Přepínač jazyka** na hlavním panelu (CS / EN). Čeština je na `/`, angličtina na `/en`,
  obě verze se generují jako samostatné statické stránky.
- **Přepínač světlého a tmavého režimu.** Volba se ukládá do `localStorage`, při
  prvním načtení se řídí systémovým nastavením a díky skriptu v `<head>` stránka
  nebliká.
- Žádné API, databáze ani cookies — vše je statické.

## Nasazení na grygar.me

Web je připravený na dvě varianty. Aktuální doména `grygar.me` běží na GitHub Pages,
takže nejjednodušší je zůstat tam.

### GitHub Pages (doporučeno pro tuto doménu)

1. Nahraj repozitář na GitHub.
2. V **Settings → Pages → Build and deployment** nastav zdroj na **GitHub Actions**.
3. Pushni do větve `main`. Workflow `.github/workflows/deploy-pages.yml` postaví
   statický export (`npm run build:static`) a nasadí složku `out/`.
4. V **Custom domain** nech `grygar.me` — soubor `public/CNAME` se do exportu
   zkopíruje automaticky. Zapni **Enforce HTTPS**.

Ruční statický build:

```bash
npm run build:static   # vytvoří out/
npm run preview:static # lokální náhled exportu
```

### Vercel

Projekt funguje i bez statického exportu, včetně optimalizace obrázků:

1. Importuj repozitář na Vercelu.
2. Přidej doménu `grygar.me`.
3. V DNS nastav záznamy podle Vercelu (A `76.76.21.21` nebo CNAME na
   `cname.vercel-dns.com`). Tím se doména odpojí od GitHub Pages.

## Kde upravovat obsah

- `src/content/cs.ts` — veškerý český text.
- `src/content/en.ts` — anglická verze stejné struktury.
- `src/content/site.ts` — co je v obou jazycích stejné: jméno, e-mail, odkazy
  a sociální sítě.
- `src/content/types.ts` — typy obsahu. Když přidáš novou položku, TypeScript
  připomene, co doplnit v obou jazycích.
- `src/app/layout.tsx` — metadata, Open Graph, JSON-LD a nastavení režimu.
- `src/app/globals.css` — barvy světlého a tmavého režimu a základní styl.
- `src/data/credly.json` — certifikace. Generuje se automaticky, needituj ručně.
- `public/badges/` — obrázky odznaků stažené z Credly.

### Certifikace z Credly

Data se nestahují za běhu webu (žádné CORS problémy ani závislost na Credly).
Aktuální odznaky se stáhnou do repozitáře příkazem:

```bash
npm run sync:credly
```

Skript přečte veřejné `badges.json` profilu
[`jakub-grygar`](https://www.credly.com/users/jakub-grygar/badges), stáhne obrázky
do `public/badges/` a přepíše `src/data/credly.json`. Po přidání nového odznaku
na Credly tedy stačí spustit tento příkaz a commitnout změny.

## Rozhraní a grafika

- `src/components/Portfolio.tsx` sestavuje obsah jednotlivých aplikací.
- `Desktop.tsx`, `AppWindow.tsx` a `DesktopIcon.tsx` řeší ovládání plochy, okna a ikony.
- `Hero.tsx` a `welcome.css` tvoří uvítací okno. Malý bitmapový font `public/fonts/grygar.woff2` obsahuje pouze znaky jména. Ikony používají dvě velikosti ve společném souboru `desktop-icons.png`.
- Pro úsporu dat mají tapety rozměry 640 × 400 px. Při přidání projektu je potřeba uložit i 640 × 400px náhled `public/images/thumbs/<název>.webp` s názvem shodným s původním JPG souborem. Velká fotka se načte při otevření detailu.
- `src/app/desktop.css` obsahuje styly plochy. Efekt obrazovky a nastavení obrazu najdeš v `src/app/crt.css` a `DisplaySettings.tsx`. Obsah oken stylují `projects.css` a `profile.css`.
- `public/images/` obsahuje vlastní tapetu `meadow.webp`, fotografie, rendery a screenshoty projektů.

## Poznámky

- Web je jednostránkový, bez databáze a bez API. Vše je statické.
- Telefon není na webu záměrně — patří jen do PDF životopisu.
- `npm run build:static` vypíná PPR (partial prefetching), protože není
  kompatibilní s `output: "export"`; klasický `npm run build` ho používá.
