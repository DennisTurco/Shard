# Sito Shard (shardpc.it)

Sito statico in HTML, CSS e un po' di JavaScript. Niente build, niente dipendenze, niente database.

## Struttura

```
index.html      pagina unica (servizi, software, lavori, chi siamo, FAQ, contatti)
404.html        pagina di errore
css/style.css   tutto lo stile (colori nelle variabili in cima)
js/main.js      menù mobile e anno nel footer
img/            logo, simbolo, favicon (foto dei lavori in img/lavori/)
fonts/          Space Grotesk e Raleway, ospitati in locale
risorse/        materiale di partenza (logo originale, palette, testo servizi): NON va caricato
.htaccess       HTTPS, redirect dei vecchi URL WordPress, cache
robots.txt, sitemap.xml
```

## Provarlo in locale

Basta aprire `index.html` nel browser, oppure:

```
python3 -m http.server 8000
```

e andare su http://localhost:8000.

## Pubblicarlo su ITRoom (cPanel)

1. **Backup prima di tutto:** in cPanel → *Backup* (o *File Manager*), scarica una copia di `public_html` e del database di WordPress.
2. **Le mail non si toccano:** stanno nel pacchetto hosting, non in `public_html`. Non eliminare account e-mail né record DNS.
3. In *File Manager* sposta il vecchio contenuto di `public_html` in una cartella fuori (es. `~/old_wordpress/`), così resta recuperabile.
4. Carica in `public_html` il contenuto di questa cartella, **tranne `risorse/` e `README.md`** (puoi caricare uno zip e usare *Extract*). Attiva *Mostra file nascosti* per vedere `.htaccess`.
5. Se il certificato HTTPS non è attivo: cPanel → *SSL/TLS Status* → *Run AutoSSL*.
6. Apri https://www.shardpc.it e controlla, anche da telefono.

Quando il sito nuovo funziona, il database di WordPress si può eliminare da *MySQL Databases*.

## Da completare

- Indirizzo email dei contatti (ora `info@shardpc.it`: verificare che la casella esista)
- Telefono / WhatsApp (commentati nella sezione Contatti)
- Foto dei lavori (galleria commentata nella sezione Lavori)
- Sezione «I nostri collaboratori» (commentata in Chi siamo)

## SEO

- **Testi e dati strutturati:** title, description, Open Graph e JSON-LD sono nel `<head>` di `index.html`. Le domande della sezione FAQ compaiono due volte (nella pagina e nel blocco `FAQPage` del `<head>`): se ne cambi una, cambia anche l'altra.
- **A ogni modifica dei contenuti** aggiorna `<lastmod>` in `sitemap.xml`.
- **Vecchi URL di WordPress:** il `.htaccess` risponde 410 (pagina eliminata), così Google li toglie dai risultati.
- **Da fare una volta sola:**
  1. [Google Search Console](https://search.google.com/search-console): aggiungi la proprietà `shardpc.it` (verifica via DNS da cPanel → *Zone Editor*), invia `https://www.shardpc.it/sitemap.xml` e chiedi l'indicizzazione della home.
  2. [Google Business Profile](https://business.google.com): scheda dell'attività con zona servita, orari, telefono e foto. Per le ricerche locali ("assistenza PC vicino a me") conta più del sito.
  3. Metti il link al sito nelle bio dei social.
- **Controlli:** [Rich Results Test](https://search.google.com/test/rich-results) per i dati strutturati, [PageSpeed Insights](https://pagespeed.web.dev) per la velocità.
