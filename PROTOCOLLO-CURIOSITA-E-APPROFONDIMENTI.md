# PROTOCOLLO OBBLIGATORIO — CURIOSITÀ E APPROFONDIMENTI CURIOMONDO

<!-- normative-language -->
**Normative language, from 12 November 2026:** English. The controlling text for public copy is `PROTOCOL-PUBLIC-PROSE.md`. Italian text in this file is a historical annex and loses where it conflicts with that protocol.


**Versione:** 1.4
**Data:** 6 ottobre 2026  
**Stato:** obbligatorio, fail-closed  
**Ambito:** ogni nuova **curiosità** e ogni nuovo **approfondimento** (evergreen, guida di comprensione, pagina in `/approfondimenti/`) pubblicati su CurioMondo  
**File operativo:** questo documento  

**Prevalenza:** per curiosità e approfondimenti questo protocollo **prevale** sulle istruzioni generiche di lunghezza breve, sulle guide “scheda”, sulle fasce 800–1.500 delle skill obsolete e su qualsiasi abitudine a produrre testo corto o superficiale.  
Non sostituisce: gate di rischio e fonti (`PROTOCOLLO-QUALITA-EDITORIALE-ADSENSE.md`), immagini (`AI-EDITORIAL-IMAGE-PROTOCOL.md`), marchio e markup del sito (`AGENTS.md`), divieto di fonti nel corpo e regole HTML.

Se questo file manca o non può essere rispettato, **non pubblicare** curiosità o approfondimenti.

---

## 0. PRINCIPIO FONDAMENTALE

Quando devi creare una Curiosità o un Approfondimento per CurioMondo.it, **NON** devi produrre contenuti brevi, superficiali, generici o simili a una semplice scheda informativa.

L’obiettivo è realizzare un **vero contenuto editoriale premium**: interessante da leggere, approfondito, ben documentato, visivamente ordinato e capace di spiegare realmente l’argomento al lettore.

Una curiosità o un approfondimento deve far pensare al lettore:

> «Sono entrato per una domanda semplice, ma ho scoperto molte cose che non sapevo.»

Parti dalla domanda o dal fatto curioso e sviluppa progressivamente: spiegazione, origine, contesto, cause, funzionamento, conseguenze, esempi italiani, dati, particolarità, falsi miti, domande naturali del lettore, aspetti ancora incerti, collegamenti con altri fenomeni.

Ogni sezione deve aggiungere **informazioni reali**. Non allungare ripetendo gli stessi concetti.

**Sintesi:**

- Curiosità ≠ risposta breve.
- Approfondimento ≠ articolo allungato artificialmente.
- Standard di qualità = **quotidiano serio italiano** (chiarezza, fonti, esempi, zero filler).

Preferisci qualità, profondità e verifica alla quantità di pezzi pubblicati.

---

## 1. SELEZIONE TEMI — OLTRE I SOLI TREND IN ASCESA (v1.1)

I **Google Trends Italia 24–48 h** sono un **campanello**, non l’unico criterio.

### 1.1 Pubblica SOLO se almeno 3 su 5 sono veri

1. C’è **volume** (query in ascesa **oppure** volume stabile alto in Italia)  
2. L’intento è **capire / sapere** (non “chi ha vinto”, non streaming, non gossip)  
3. C’è un **meccanismo** da spiegare (come funziona, perché esiste, da dove nasce)  
4. Esiste almeno una **fonte primaria** (legge, Gazzetta, ministero, ISS, ISTAT, banca, ente ufficiale, paper)  
5. La guida sarà **utile tra 6 mesi** (non legata solo al titolo di ieri)

### 1.2 Fonti di tema (ordine di peso)

| Peso | Fonte | Uso |
|------|--------|-----|
| 1 | Volume **stabile** + intento “capire” | Costruire il catalogo permanente |
| 2 | Soldi / tasse / salute / burocrazia / diritti con fonte ufficiale | Fiducia e ritorno SEO |
| 3 | Google Trends Italia 24–48 h (se passa 3/5) | Scoprire temi nuovi |
| 4 | Calendario (feste, scadenze, stagioni) | Pianificazione |
| 5 | Gap sul sito o gap chiaro in italiano | Differenziazione |
| 6 | “People also ask” / ricerche correlate sotto una query | Cluster di domande da coprire |

### 1.3 Priorità tematiche di default

1. Soldi / tasse / bonus / scadenze  
2. Salute / prevenzione / trasmissione  
3. Legge / diritti / burocrazia / feste istituzionali  
4. Scienza / ambiente / fenomeni spiegabili  
5. Storia / cultura / “perché si fa così in Italia”  
6. Curiosità pure solo se c’è meccanismo + fonte

### 1.4 Scarta sempre

- Risultati sportivi, streaming, gossip, meteo del giorno  
- Notizie già coperte senza nuovo angolo evergreen  
- Query senza oggetto durevole (“oggi cosa succede”, “chi è uscito”)  
- Temi senza fonte verificabile  
- Spike senza meccanismo da spiegare


### 1.6 Volume di ciclo (v1.1.1)

| Contesto | Massimo per ciclo |
|----------|-------------------|
| **Trends / curiosità in tendenza** (`approfondimenti-da-trend`) | **10** guide |
| Evergreen sotto notizie del giorno (`approfondimenti-evergreen`) | 3 guide (o quanto già previsto dalla skill, senza superare 10) |
| Homepage rail «Curiosità e approfondimenti» | **10** card in evidenza (sempre le più recenti) |
| Indice `/approfondimenti/` | Tutte le guide pubblicate (nessun tetto di 3) |

Non pubblicare 10 pezzi deboli: il tetto è un massimo, non una quota. Ogni pezzo deve passare i 3/5 criteri e la soglia di lunghezza.

### 1.5 Deduplica

Se esiste già una guida CurioMondo equivalente → **collegare**, non duplicare.  
Stesso argomento con angolo autonomo e sostanziale → nuovo pezzo ammessibile.

---

## 2. DIFFERENZA TRA «CURIOSITÀ» E «APPROFONDIMENTO»

### 2.1 Curiosità

Parte da una domanda o un fenomeno sorprendente (scienza, storia, natura, tecnologia, cultura).  
La risposta arriva **subito** nei primi paragrafi, poi diventa un **viaggio** nell’argomento.  
Non è una scheda di 150 parole.

### 2.2 Approfondimento

Tratta un argomento importante in modo **sistematico e completo**.  
Risponde progressivamente a: che cos’è, come funziona, perché esiste, come si è arrivati qui, dati, conseguenze, aspetti meno noti, controversie, cosa sappiamo / cosa no.  
Permette a chi parte da zero di capire **senza banalizzare**.

---

## 3. LUNGHEZZA OBBLIGATORIA (v1.1 — prevale sulle skill 800–1500)

**Conta solo il corpo** (`.art-body` / testo della guida). Non contare menu, sidebar, footer, titoli di sistema.

| Tipo | Parole obbligatorie | Quando |
|------|---------------------|--------|
| Guida / curiosità standard | **2.000 – 3.500** | Tema chiaro, un meccanismo principale |
| Guida premium | **3.500 – 5.000+** | Fisco, salute, legge, storia istituzionale, temi multi-layer |
| Minimo assoluto | **1.800** | Se non si arriva a 1.800 con **sostanza verificata** → **NON PUBBLICARE** |

- **Non** riempire per raggiungere la fascia.  
- **Non** comprimere un tema da 4.000 parole in 900.  
- Se manca materia → non pubblicare (mai filler).  
- Questa sezione **prevale** sulle fasce 800–1.500 scritte in skill o template obsoleti.

---

## 4. RICERCA PRIMA DELLA SCRITTURA

Ordine di privilegio:

1. fonti primarie  
2. istituzioni / enti pubblici  
3. università e paper  
4. organizzazioni internazionali  
5. documentazione ufficiale  
6. testate autorevoli solo se necessarie  

Ogni numero, data, articolo di legge o affermazione forte deve essere **verificabile**.  
Se le fonti non concordano: **spiega l’incertezza**, non scegli a caso.  
Ipotesi ≠ fatti.

---

## 5. STRUTTURA EDITORIALE OBBLIGATORIA

```
1. H1 chiaro e specifico: anche dichiarativo; domanda solo se descrive il reale intento della guida
2. Box «In sintesi» above the fold — 3–4 punti chiave entro i primi 100 px del contenuto editoriale
3. Lead 120–180 parole — risposta in pillola + perché conta
4. Indice (opzionale se >3.000 parole)
5. Corpo H2/H3:
   - definizione precisa
   - origine / perché esiste
   - come funziona (passo-passo)
   - esempi concreti italiani (numeri, scaglioni, casi, date)
   - cosa cambia per il cittadino / cosa sapere in pratica
   - limiti, eccezioni, miti da sfatare
   - contesto più ampio (se utile)
6. Almeno una tabella HTML di dati o confronto, pertinente e accessibile
7. FAQ visibili 3–5 (da domande reali) e markup `FAQPage` coerente, quando ammissibile
8. «Fonti consultate» (`.art-sources`) — mai «Fonte:» nel corpo
```

### Titolo
Interessante ma **preciso**. Segue `PROTOCOLLO-TITOLI-CTR.md` v2.0: la curiosità nasce dal tema e dai fatti, non da una domanda obbligatoria. Anche il titolo dichiarativo è valido. «Che cos'è», «come» e «perché» sono ammessi quando esprimono un reale intento di comprensione, non come schema seriale. Tema vicino all'inizio e 55–70 caratteri sono orientamenti; niente 70/30, informazioni nascoste per il clic o promesse non mantenute. Per i titoli prevale il protocollo dedicato.

### Lead
Entra subito nel tema. Vietato: «Fin dall’alba dei tempi…», «In un mondo sempre più…».

### Corpo
H2/H3 ammessi e utili (vietati solo nelle notizie flash/standard).  
Sezioni sostanziose, non micro-titoletti vuoti.

### 5.1 Gli 8 elementi chiave di ogni guida o approfondimento (v1.3)

1. **Box «In sintesi» above the fold.** Deve essere il primo blocco informativo dopo H1, eventuale sottotitolo e metadati, comunque entro i primi 100 px del contenuto editoriale e prima del lead esteso, dell'indice e della hero quando lo stampo consente tale ordine. Contiene **3–4 punti**, risponde subito all'intento e non duplica parola per parola il lead. Un riepilogo finale è facoltativo e deve aggiungere valore.
2. **Tabella dati o confronto.** Ogni guida deve contenere almeno una vera tabella HTML (`table`, `thead`, `tbody`, intestazioni `th`, caption o testo introduttivo) con dati, requisiti, differenze, costi, tempi o scenari utili. La tabella deve essere leggibile su mobile, accessibile, basata su dati verificati e non creata come riempitivo. Se il tema non offre numeri, usare un confronto fattuale tra concetti o procedure.
3. **Paragrafi brevi e H2/H3 orientati alle query.** Ogni paragrafo tratta una sola idea, usa normalmente 2–4 frasi e non supera 60 parole; evitare muri di testo. H2 e H3 devono rispondere a domande o sotto-intenti reali espressi con linguaggio naturale. Vietati keyword stuffing, titoli seriali e sottotitoli scritti soltanto per intercettare una query.
4. **Interruzioni editoriali compatibili con gli annunci.** Organizzare il corpo in blocchi naturali di circa **250–300 parole**, separati da H2/H3, tabelle, box o passaggi di lettura. Questi punti possono ospitare In-Article Ads tramite la pipeline pubblicitaria approvata. Non inserire annunci manuali, contenitori vuoti, inviti al clic o spazi artificiali; contenuto, leggibilità e policy AdSense prevalgono sempre.
5. **FAQ visibili con dati strutturati coerenti.** Inserire **3–5 domande e risposte** utili alla fine del corpo. Quando la pagina e il tema sono ammissibili, aggiungere JSON-LD `FAQPage`: ogni `Question` e `acceptedAnswer` deve riprodurre fedelmente contenuto visibile nella pagina. Il markup non garantisce rich result e non deve essere usato per domande promozionali, duplicate o nascoste.
6. **Cross-linking interno.** Inserire normalmente **2–3 link contestuali** verso approfondimenti o articoli CurioMondo realmente complementari, nel punto in cui aiutano il lettore. Se il catalogo non offre due destinazioni pertinenti, non forzare: documentare l'eccezione nel controllo editoriale e usare soltanto i link utili. Restano vietati anchor generiche, ripetizioni e reti artificiali.
7. **Tracciabilità editoriale.** Il punto 7, non esplicitato nell'elenco originario, viene reso operativo usando requisiti già obbligatori: autore o redazione identificabile, link a «Come lavoriamo», data di pubblicazione e aggiornamento reale, fonti primarie finali e disclosure delle immagini IA. Non inventare credenziali, revisioni o date.
8. **E-E-A-T e tutela YMYL.** Per finanza, salute, diritto, sicurezza e tecnologia sensibile usare fonti primarie aggiornate, distinguere fatti, esempi e incertezze, indicare limiti ed eccezioni e chiudere con un disclaimer chiaro e specifico. Il tono deve essere autorevole ma non sostituire consulenza medica, legale o finanziaria; vietate promesse di risultato e formule assolute non supportate.

Questi otto elementi servono prima di tutto la persona. Nessuno autorizza affermazioni come «Google adora», «garantisce il ranking», «riduce il bounce rate» o «aumenta il rendimento»: SEO, rich result, CTR e ricavi sono possibili effetti, mai risultati garantiti.

### 5.2 Layout, box e qualità visiva professionale (obbligatorio, v1.4)

La qualità visiva ha lo stesso peso della correttezza testuale. Una guida con box poco leggibili, colori casuali, tabelle spezzate o gerarchia confusa **non è pronta per la pubblicazione**.

- Box «In sintesi», tabelle, FAQ, indici e richiami devono usare componenti condivisi del sito e una palette sobria, coerente con CurioMondo. Vietati colori fluorescenti, combinazioni aggressive, gradienti decorativi che riducono la lettura e CSS inline improvvisato quando esiste una classe comune.
- Testo e icone devono mantenere contrasto almeno **WCAG AA**: 4,5:1 per testo normale e 3:1 per testo grande o componenti essenziali. Non usare grigio chiaro su bianco, blu scuro su nero o testo sopra immagini senza fondo protettivo.
- Ogni componente deve essere leggibile sia in modalità chiara sia in modalità scura. Colore del testo, sfondo, bordi, link, hover e focus devono restare distinguibili in entrambi i temi.
- Il box iniziale deve avere titolo evidente, 3–4 punti ariosi, padding coerente e nessuna riga compressa. La decorazione non deve competere con l'informazione.
- Le tabelle devono avere intestazioni riconoscibili, righe facilmente seguibili, caption descrittiva, scorrimento orizzontale su mobile e celle che non tagliano parole o valori.
- La pagina deve mantenere ritmo verticale regolare: spaziature coerenti tra lead, hero, box, indice, sezioni, tabella, FAQ e fonti. Evitare blocchi attaccati, vuoti eccessivi e salti di stile.
- Prima del push eseguire un controllo visivo almeno a larghezza mobile e desktop, in tema chiaro e scuro. Verificare leggibilità reale, overflow, focus da tastiera, gerarchia H1/H2/H3 e assenza di sovrapposizioni.
- Design e scrittura devono apparire parte dello stesso prodotto editoriale: titoli chiari, frasi curate, dati allineati e componenti che aiutano la scansione. Nessun elemento puramente ornamentale può indebolire comprensione o autorevolezza.

### Chiusura
Non ripetere il lead. Lascia concetto chiave, conseguenza o domanda ancora aperta.

---

## 6. SCRITTURA

Tono: **quotidiano serio** (professionale, divulgativo, chiaro, coinvolgente).

- NON enciclopedia fredda  
- NON tema scolastico  
- NON post social  
- NON frasi contorte per sembrare esperti  

Spiega il complesso con parole semplici **senza impoverire**.  
Almeno **un esempio numerico o caso concreto italiano** per guida.  
Almeno **una fonte primaria** citata in modo narrativo nel testo.  
Restano i divieti di meta-commenti redazionali, prima persona di redazione e elenchi «Fonte:» nel corpo.

---

## 7. VIETATO IL FILLER

Vietati: ripetizioni, paragrafi generici, intro lunghissime, conclusioni che solo riassumono, elenchi di riempimento, motivazionali, ovvietà, sezioni da 2–3 frasi senza sostanza, clickbait, sensazionalismo, dati non verificati.

Se eliminando un paragrafo non si perde informazione utile, quel paragrafo **non serve**.

---

## 8. ELEMENTI VISIVI (opzionali, solo se utili)

| Elemento | Uso |
|----------|-----|
| In sintesi | 3–4 punti iniziali, obbligatori above the fold |
| Il dato | numero chiave |
| Lo sapevi? | fatto documentato e sorprendente |
| Attenzione | equivoco comune |
| Cosa sappiamo davvero | fatti vs ipotesi |
| Timeline | storia / norme nel tempo |
| Tabelle | almeno un confronto o set di dati HTML, obbligatorio |

Clona classi e stampi **già presenti** sul sito. Non inventare CSS.

---

## 9. IMMAGINI

- Hero **3:2**, qualità alta, pertinente, alt descrittivo  
- Varianti webp 480 / 800 / 1200 secondo pipeline repo  
- Illustrazione IA = disclosure, mai falsa prova documentaria  
- Rispettare `AI-EDITORIAL-IMAGE-PROTOCOL.md` e `automation/prompts/image-generation-contract.txt`

---

## 10. SEO SENZA ROVINARE IL TESTO

Keyword e correlate **naturali**. Titolo SEO, meta description, slug chiaro, link interni.  
Qualità editoriale **prima** della densità keyword. Niente keyword stuffing.

Slug consigliati: `che-cose-…`, `perche-…`, `come-funziona-…` (corti, italiani, senza data salvo necessità).

### 10.1 Collegamenti interni tra approfondimenti (obbligatorio dal 6 ottobre 2026; aggiornato v1.3)

Ogni nuovo approfondimento, e ogni approfondimento sottoposto a revisione sostanziale, deve essere confrontato con il catalogo già pubblicato per individuare eventuali guide realmente complementari.

- Inserire collegamenti nel corpo **solo quando aiutano il lettore a capire, verificare un concetto preliminare o proseguire naturalmente il percorso**.
- Il link deve comparire nel punto in cui nasce il bisogno informativo, dentro una frase normale e professionale; l'anchor text deve descrivere con chiarezza la pagina collegata.
- Obiettivo ordinario: **2–3 collegamenti contestuali** per guida. Se non esistono almeno due destinazioni realmente pertinenti, non forzare: inserire soltanto i link utili e registrare l'eccezione nel controllo editoriale.
- Preferire approfondimenti CurioMondo specifici e complementari. Non collegare due pagine soltanto perché appartengono alla stessa categoria.
- Vietati link forzati, liste artificiali di keyword, anchor ripetitive o sovraottimizzate, formule generiche come «clicca qui» e blocchi creati solo per aumentare il numero di collegamenti.
- Evitare di ripetere più volte lo stesso collegamento nella stessa guida, salvo una necessità editoriale concreta.
- Quando si pubblica una nuova guida, valutare anche se uno o più approfondimenti già online meritano un collegamento verso la nuova pagina. Aggiungerlo solo se migliora davvero il testo esistente; la reciprocità non è automatica.
- Ogni collegamento deve usare l'URL canonico corretto, puntare a una pagina pubblicata e superare il controllo HTTP previsto dalla pipeline. Link rotti, redirect evitabili o destinazioni non equivalenti vanno corretti prima della pubblicazione.

Il principio è: **costruire percorsi di lettura utili, non una rete artificiale di link SEO**.

---

## 11. ORIGINALITÀ

Sintesi di **più fonti**, non riscrittura di una sola pagina.  
Valore CurioMondo = organizzazione, spiegazione, esempi IT, falsi miti, FAQ utili.  
Obiettivo: una delle pagine **più utili in italiano** su quell’argomento.

---

## 12. FONTI

Sezione finale **«Fonti consultate»** (`.art-sources`).  
Mai inventare studi, URL, date, istituzioni.  
Mai «Fonte:» nel corpo.

---

## 13. WORKFLOW DI PUBBLICAZIONE (obbligatorio)

1. Seleziona fino a **10 temi** da Trends (o fino a 10 in un ciclo misto Trends + altri criteri §1); se non c’è materia valida, meno — mai filler  
2. Verifica fonti primarie  
3. Scrivi la guida intera (**2.000–5.000+** parole di corpo) applicando gli otto elementi del §5.1 e la qualità visiva del §5.2
4. Verifica box iniziale, tabella HTML, paragrafi/H2-H3, interruzioni ogni 250–300 parole, FAQ visibili + JSON-LD coerente, E-E-A-T, disclaimer YMYL, contrasto e resa light/dark
5. Individua e inserisci i collegamenti interni contestuali previsti dal §10.1; valuta gli eventuali richiami utili dalle guide già online
6. Hero 3:2 + webp
7. File `approfondimenti/<slug>.html` (stampo vivo del sito)
8. Stesso commit:
   - card in cima a `approfondimenti/index.html`  
   - homepage rail «Curiosità e approfondimenti» (max **10** card in evidenza = le 10 più recenti; le altre restano in `/approfondimenti/` e in index)  
   - blocco `.cm-evergreen-reader` sotto ogni notizia padre, se esiste  
   - `search-index` / sitemap / `_redirects` / manifest secondo pipeline  
9. Gate: `python3 tools/repository_integrity_gate.py` e `python3 tools/predeploy.py` → exit 0
10. Push `main` (`Nicaiseaho7/curiomondo1`)
11. Verifica live HTTP 200 (pagina + hero e collegamenti interni). Solo allora → **PUBBLICATO**

Un pezzo solo in chat **non** è pubblicato.

---

## 14. CHECKLIST PRE-PUBBLICAZIONE

- [ ] Almeno 3/5 criteri di selezione  
- [ ] Corpo ≥ 1.800 parole (target 2.000–5.000+) **senza filler**  
- [ ] Risposta alla domanda principale nei primi paragrafi  
- [ ] Almeno un esempio / dato italiano concreto  
- [ ] Almeno una fonte primaria  
- [ ] Box «In sintesi» iniziale con 3–4 punti entro i primi 100 px del corpo
- [ ] Almeno una tabella HTML utile, accessibile e verificata
- [ ] Paragrafi brevi; nessuno oltre 60 parole; H2/H3 rispondono a query reali senza stuffing
- [ ] Interruzioni editoriali naturali circa ogni 250–300 parole, senza slot pubblicitari vuoti o inviti al clic
- [ ] FAQ finali 3–5, non ripetitive, visibili e allineate all'eventuale JSON-LD `FAQPage`
- [ ] Fonti solo in `.art-sources`  
- [ ] 2–3 collegamenti interni contestuali verificati, oppure eccezione motivata se non esistono destinazioni pertinenti
- [ ] Autore/redazione, metodo, date reali, fonti e disclosure presenti
- [ ] Disclaimer chiaro e specifico nei temi YMYL; limiti e incertezze espliciti
- [ ] Box e componenti usano colori professionali, contrasto WCAG AA e classi condivise
- [ ] Controllo visivo mobile/desktop e modalità chiara/scura superato; nessun overflow o sovrapposizione
- [ ] Hero 3:2 e gate immagini  
- [ ] Index + homepage rail + (se serve) evergreen-reader  
- [ ] predeploy exit 0 + URL live 200  
- [ ] Non sembra una risposta chatbot allungata

Se sembra una scheda corta o un testo generico → **NON È PRONTA**.

---

## 15. COSA SCARTARE SUBITO

`NON PUBBLICARE` se:

- corpo sotto 1.800 parole di sostanza  
- scheda superficiale senza viaggio nell’argomento  
- manca ricerca primaria quando l’oggetto lo richiede  
- allungamento solo con ripetizioni  
- dati/URL/studi inventati  
- violazione gate immagini o rischio  
- guida equivalente già online (collegare invece)

---

## 16. PROMPT CORTO DA INCOLLARE A OGNI CICLO

```
Esegui il PROTOCOLLO-CURIOSITA-E-APPROFONDIMENTI.md v1.4 (CurioMondo).

1) Seleziona fino a **10 temi** da Trends IT 24-48h (e/o volume stabile + gap sito) che passano almeno 3/5 criteri §1. Massimo 10 per ciclo; meno se manca materia.
2) Per ciascun tema: guida evergreen 2000–5000+ parole di corpo, italiano da quotidiano, box In sintesi iniziale 3–4 punti, almeno una tabella HTML utile, paragrafi brevi, H2/H3 su query reali, passaggi naturali ogni 250–300 parole, FAQ finali 3–5 con JSON-LD coerente quando ammissibile, tracciabilità ed E-E-A-T/YMYL. Box e tabelle devono avere colori professionali, contrasto WCAG AA, resa chiara/scura e layout mobile/desktop verificato. Minimo assoluto 1800; sotto soglia o senza sostanza → non pubblicare.
3) Inserisci normalmente 2–3 collegamenti interni naturali verso pagine complementari (§10.1); se non esistono destinazioni pertinenti, non forzare e registra l'eccezione. Verifica URL canonici e richiami sensati dalle guide esistenti.
4) Hero 3:2 protocollo immagini; pubblica in approfondimenti/, aggiorna index, homepage rail (max 10 card), evergreen-reader sotto padri, search-index, sitemap, redirects.
5) Gate predeploy exit 0; commit+push main Nicaiseaho7/curiomondo1; verifica URL live 200 e link interni.
6) Scarta gossip/sport result/meteo/streaming. Niente filler. Repo protocolli vincono su skill obsolete 800–1500.
```

---

## 17. RIFERIMENTI INCROCIATI

Lettura obbligatoria:

1. `AGENTS.md`  
2. **`PROTOCOLLO-CURIOSITA-E-APPROFONDIMENTI.md`** (questo file — **prevale** per curiosità/approfondimenti)  
3. `PROTOCOLLO-SCRITTURA-PROFESSIONALE.md`  
4. `PROTOCOLLO-QUALITA-EDITORIALE-ADSENSE.md`  
5. `AI-EDITORIAL-IMAGE-PROTOCOL.md`  
6. `automation/prompts/image-generation-contract.txt`  
7. `PROTOCOLLO-REDAZIONE-CORPO.md`  
8. `CURIO-MONDO-PROTOCOLLO-MAESTRO.md`  
9. uno stampo vivo di approfondimento già online  

Skill collegate (devono deferire a questo file):

- `skills/approfondimenti-evergreen/SKILL.md`  
- skill server `approfondimenti-da-trend` / `approfondimenti-evergreen`  
- trigger Trends → guide permanenti (non notizie)

---

**Fine protocollo v1.4 — 6 ottobre 2026.**
**Changelog v1.1:** criteri di selezione oltre i soli trend; fasce 2.000–5.000+ parole; minimo 1.800; priorità tematiche; prompt corto; homepage rail max 3 in evidenza; **fino a 10 guide da Trends per ciclo** (v1.1.1); prevalenza sulle skill 800–1.500.

**Changelog v1.1.1 (29 settembre 2026):** massimo guide da Trends / curiosità in tendenza per ciclo portato da 3 a **10**. L’index `/approfondimenti/` e la pubblicazione accettano fino a 10 pezzi.

**Changelog v1.1.2 (29 settembre 2026):** rail homepage «Curiosità e approfondimenti» portata da max 3 a **max 10** card in evidenza (le più recenti).

**Changelog v1.2 (6 ottobre 2026):** introdotto il collegamento interno contestuale tra approfondimenti complementari, senza quantità rigide, forzature SEO o reciprocità automatica; aggiunti controllo degli URL e verifica dei richiami utili dalle guide già pubblicate.

**Changelog v1.3 (6 ottobre 2026):** introdotti otto requisiti operativi per ogni guida: box «In sintesi» iniziale, tabella HTML, paragrafi brevi e H2/H3 orientati agli intenti, interruzioni editoriali compatibili con gli annunci, FAQ visibili con markup coerente, 2–3 link contestuali salvo eccezione motivata, tracciabilità editoriale ed E-E-A-T con disclaimer YMYL. Escluse promesse automatiche di ranking, rich result, CTR o rendimento pubblicitario.

**Changelog v1.4 (6 ottobre 2026):** resa obbligatoria la qualità visiva professionale di box, tabelle e componenti: palette coerente, contrasto WCAG AA, supporto light/dark, spaziatura editoriale, responsive mobile/desktop, accessibilità e controllo visivo prima del push. Layout, design e scrittura sono ora un unico gate editoriale.


### Tipografia delle pagine guida

Nelle singole pagine in `/approfondimenti/`, usa `/assets/css/approfondimenti-come-notizie.css?v=2` dopo il CSS degli articoli. Titoli, sottotitoli e testo usano Source Sans 3, senza Georgia. Il foglio non va incluso nelle notizie. A ogni modifica del foglio incrementare la versione nei riferimenti per invalidare la cache.
