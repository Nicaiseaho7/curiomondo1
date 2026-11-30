# Istruzioni obbligatorie per agenti IA

## News Sitemap — 1.000 notizie al giorno (29 novembre 2026)

Ordine del proprietario. Non scade. Vale a ogni pubblicazione di notizie, anche in una chat nuova. Non dipende dalla memoria della conversazione: si rilegge questo paragrafo.

Il proprietario pubblica circa **1.000 notizie al giorno**. La sitemap generale le tiene tutte. La News Sitemap tiene solo le ultime **48 ore** e al massimo **1.000 URL per file**.

A ogni lotto, prima del push:

- togliere da `news-sitemap.xml` le notizie con `news:publication_date` più vecchia di 48 ore (fuso Europe/Rome);
- non toglierle da `sitemap.xml`, dal sito o dall’indice: ci sono già;
- se nelle 48 ore restano più di 1.000 notizie, il resto va in `news-sitemap-2.xml` (poi `-3`, e così via), dichiarato in `robots.txt`. A regime, 1.000 al giorno riempiono due file, non tre;
- non superare 1.000 URL nello stesso file: Google ignora gli indirizzi oltre il millesimo. Non è una penalizzazione;
- quando `sitemap.xml` si avvicina a 50.000 URL, spezzarla in un indice. Non aspettare di superarlo.

Non riscrivere notizie già indicizzate per fare spazio. La pulizia riguarda solo l’elenco News.

## Riquadro dati — solo «In breve» (30 novembre 2026)

Ordine del proprietario. Non scade. Vale per ogni notizia nuova. Gli articoli già online non si riscrivono.

Il riquadro con tre dati si intitola solo **In breve** (`aside.cm-flow-brief`). Non si usa più «Il punto in tre dati», né il pannello `cm-insight` / `cm-data-cube`. Se un pacchetto nuovo lo porta, prima del push si cambia il titolo in «In breve» e si lascia il markup di `cm-flow-brief`. Non si toglie il riquadro.

## Autonomia autorizzata dal proprietario — 2 ottobre 2026

Le richieste operative del proprietario autorizzano gli interventi necessari per portarle a termine nel progetto CurioMondo, inclusi aggiornamenti dei protocolli, correzioni e pubblicazione su `main`. Procedere senza riconferme per il lavoro già autorizzato e completare le verifiche necessarie.

Dal 6 ottobre 2026 il PDF privato usato in precedenza per la Domanda del giorno è ritirato e non deve più essere cercato, consultato, caricato o citato. Il titolo della Domanda del giorno viene fornito esclusivamente dal proprietario con una richiesta esplicita. Se il proprietario non fornisce il titolo, non inventare, non scegliere dalla vecchia coda e non pubblicare una Domanda del giorno sostitutiva; le attività editoriali non collegate possono proseguire normalmente. Restano validi l'ambito della richiesta e i vincoli di sicurezza degli strumenti.

## REVISIONE v503 — GATE PROPORZIONATO E AUTORIPARAZIONE

**Data:** 22 settembre 2026  
**Stato:** obbligatorio, permanente e prevalente sulle regole incompatibili precedenti.

L'obiettivo operativo è pubblicare un numero maggiore di articoli interessanti senza ridurre accuratezza, trasparenza o sicurezza.

- Per notizie ordinarie e contenuti di servizio è sufficiente una fonte primaria o ufficiale autentica e competente. La seconda conferma è consigliata, non obbligatoria.
- Per flash, notizie ordinarie e servizio basta un solo elemento concreto di utilità o valore aggiunto. Due elementi sono richiesti soltanto per analisi e approfondimenti autonomi.
- La rilevanza nazionale, l'esclusività e la pubblicazione entro 24 ore non sono requisiti. Sono ammesse notizie locali, di nicchia, culturali, sportive, di spettacolo e sviluppi fino a sette giorni o oltre quando ancora attuali, ricercati, utili o nuovi per CurioMondo.
- Una storia già trattata non si ripubblica come secondo articolo. È duplicato anche un titolo diverso sulla stessa partita, sullo stesso fatto, su una seconda anteprima o sullo stesso risultato. Se arrivano fatti nuovi e verificati, si aggiorna il pezzo già online, stesso indirizzo, con «aggiornamento» in rosso sulla card. Vale `automation/prompts/divieto-duplicati.txt`.
- Un difetto tecnico riparabile non comporta lo scarto dell'articolo. L'agente è autorizzato a correggere autonomamente file, indici, feed, sitemap, canonical, dati strutturati, immagini, collegamenti, categorie, cache-busting e pipeline necessari alla pubblicazione, limitandosi al repository CurioMondo e preservando i contenuti già validi.
- Dopo una riparazione, rieseguire il gate tecnico. Dichiarare conclusa la pubblicazione solo dopo il superamento dei controlli predeploy e live.
- Restano bloccanti: fatti inventati, fonti false, accuse o dati sensibili non verificati, citazioni inesistenti, immagini fuorvianti, violazioni legali, contenuti privi di sostanza e problemi tecnici non risolti dopo i tentativi sicuri di riparazione.

Il principio è: **riparare e pubblicare quando la storia è valida; bloccare soltanto quando il difetto editoriale non è sanabile o il rilascio tecnico resta non valido.**


## Standard scrittura professionale v502 — prevalenza assoluta sul testo pubblico

Dal 22 settembre 2026, ore 06:00 (Europe/Rome), ogni nuovo articolo CurioMondo e ogni revisione richiesta di un articolo già pubblicato seguono `PROTOCOLLO-SCRITTURA-PROFESSIONALE.md`.

Questo file prevale su qualunque istruzione precedente incompatibile relativa a titolo, lead, piramide invertita, paragrafi, attribuzione, citazioni, numeri, stile, meta-commenti, contesto, SEO, lunghezza, sottotitoli e chiusura.

Sostituisce in particolare:

- le soglie fisse di caratteri (v248, v257 e successive, compreso l’obbligo 3.000–7.000);
- l’obbligo di allungare un pezzo per raggiungere una fascia;
- il divieto meccanico di H2/H3 nel corpo quando un sottotitolo informativo aiuta davvero la lettura.

Non sostituisce:

- il gate di rischio e la verifica delle fonti (`PROTOCOLLO-QUALITA-EDITORIALE-ADSENSE.md`, revisione v471);
- `PROTOCOLLO-SCOPERTA-NOTIZIE.md`;
- il protocollo immagini;
- il gate tecnico di pubblicazione completa.

Le fasce flash / standard / approfondimento restano un'etichetta di formato, non un obiettivo di riempimento. Dal 14 novembre 2026 il corpo di ogni notizia ha un minimo esecutivo di 200 parole (`PROTOCOLLO-REDAZIONE-CORPO.md`). Sotto 200 non si pubblica. Non esiste un tetto: se ci sono altri fatti verificati e non ripetitivi, il pezzo li contiene e può superare di molto le 200 parole. Il minimo non si raggiunge con riempitivi. Se la materia non basta per 200 parole senza riempitivi, non si pubblica.

I nuovi articoli non devono dichiarare `data-length-policy="3000-7000"`.

## Titoli con curiosità veritiera e professionale — revisione 2.1, 2 ottobre 2026

Per il titolo di ogni articolo nuovo, e di ogni revisione di titolo richiesta, vale `PROTOCOLLO-TITOLI-CTR.md`.

- Il titolo dichiarativo, diretto e informativo è la scelta ordinaria. Ogni titolo deve offrire un motivo concreto e veritiero per approfondire: dettaglio distintivo, novità, contrasto, conseguenza, limite o utilità documentati. Non basta essere corretto ma generico; non sono obbligatorie sorpresa o suspense.
- Aboliti la regola 70/30, l'obbligo di nascondere un dettaglio e il divieto di titoli descrittivi. Non creare suspense su informazioni essenziali.
- Domande solo se realmente giustificate dal contenuto, mai come schema seriale. Vale anche per «cosa cambia», «cosa rischia», «quali…» senza punto interrogativo.
- Confrontare i titoli reali degli ultimi 10 articoli e quelli del lotto: evitare attacchi, code e strutture generiche ripetute; non ruotare sinonimi per mascherarle.
- Individuare internamente il motivo per approfondire e il suo riscontro nel corpo e nelle fonti. Applicare il test del titolo isolato su Google e della promessa mantenuta: fatto comprensibile, interesse specifico, dettagli realmente presenti nel pezzo. Vietato anche il clickbait formalmente vero ma fuorviante.
- Tema vicino all'inizio; 55–70 caratteri come orientamento, non obbligo. Accuratezza, attribuzione e italiano naturale prevalgono sulla misura e sul clic.
- Non si riscrivono i titoli già online solo per questa regola.

Questa sezione e `PROTOCOLLO-TITOLI-CTR.md` v2.1 prevalgono, solo sulla formulazione del titolo, sulle istruzioni incompatibili degli altri protocolli, manifest, prompt e riepiloghi legacy nelle skill, comprese le vecchie indicazioni di curiosità facoltativa. Non applicare eventuali richiami residui al 70/30.


## Regola editoriale flessibile v471 — prevalenza assoluta

Per selezione, verifica e pubblicazione delle notizie prevale la revisione v471 del 21 settembre 2026. Il protocollo deve favorire la pubblicazione di contenuti affidabili e utili, senza pretendere che ogni notizia sia eccezionale, esclusiva o assimilabile a un'inchiesta.

- **Rischio alto:** politica sensibile, accuse, reati, salute, minori, vittime, guerre, sicurezza e finanza richiedono fonte primaria più conferma indipendente, oppure almeno due fonti secondarie realmente indipendenti.
- **Rischio ordinario:** sport, cinema, serie TV, cultura, tecnologia, spettacolo, comunicati aziendali e fatti non controversi possono essere pubblicati sulla base di una fonte primaria autentica e competente. Una seconda fonte è consigliata, non obbligatoria.
- **Servizio:** calendari, orari, programmi, uscite, bandi, risultati, guide e informazioni pratiche possono basarsi sulla fonte ufficiale pertinente.
- Una notizia oltre le 24 ore non è automaticamente vecchia: è pubblicabile quando resta attuale, ricercata, utile, presenta uno sviluppo o consente un contributo CurioMondo concreto.
- Basta **almeno un elemento reale di valore aggiunto** per flash, notizie ordinarie e contenuti di servizio. Due elementi restano richiesti per analisi e approfondimenti autonomi.
- Stesso argomento già pubblicato non si ripubblica con un altro titolo. I fatti nuovi e verificati si aggiungono all’articolo esistente: è un aggiornamento, non un duplicato. Un secondo articolo è ammesso solo se quel fatto non è ancora sul sito. Dettaglio: `automation/prompts/divieto-duplicati.txt`.
- La lunghezza ha un minimo esecutivo di 200 parole nel corpo e nessun tetto. L'obiettivo è superare 200 con altri fatti verificati, mai con riempitivi. Sotto 200, o sopra 200 solo grazie a ripetizioni, non si pubblica.
- Un problema tecnico non annulla l'idoneità editoriale della storia: la notizia resta approvata ma la pubblicazione va completata e dichiarata conclusa solo dopo tutti i controlli tecnici e live.
- Restano sempre bloccanti falsità, attribuzioni ingannevoli, accuse non verificate, fonti contraffatte, dati inventati, immagini fuorvianti e pagine prive di sostanza.

Questa sezione sostituisce le precedenti regole incompatibili su doppia conferma universale, due valori aggiunti obbligatori per ogni formato, limite automatico di 24 ore, soglie quantitative di rilevanza e scarto editoriale causato da problemi tecnici riparabili.

## eBook Domanda del giorno — dall’11 novembre 2026
Ogni nuovo eBook della Domanda del giorno ha almeno **10.000 parole**. Sopra le 10.000 è conforme; non c’è un tetto. Restano **8–12 capitoli**, una schermata per capitolo, e l’indicizzazione (`index,follow`, canonical, sitemap, indice di ricerca). Gli eBook già pubblicati, anche quelli da 22.000–32.000 parole, non si riscrivono per questa regola. Dettaglio in `CURIO-MONDO-PROTOCOLLO-MAESTRO.md`.

## Fonte della Domanda del giorno — 6 ottobre 2026
La sola fonte ammessa per una nuova Domanda del giorno è il titolo/domanda inviato esplicitamente dal proprietario. `automation/state/daily-questions.json` è materiale storico e non è una coda pubblicabile. Non selezionare domande automaticamente, non usare numerazioni o verifiche del vecchio PDF e non attribuire al proprietario testi che non ha fornito. In assenza di un nuovo titolo esplicito, saltare la Domanda del giorno senza bloccare notizie, guide o correzioni non collegate.

## Divieto di pubblicare duplicati — 8 novembre 2026
Prima di ogni pacchetto si legge per intero ogni articolo e lo si confronta con le notizie già online: fatto, luogo e giorno, non solo lo slug. È il primo filtro. Una riscrittura più corta o più lunga dello stesso fatto è un duplicato e non si pubblica, nemmeno con un altro titolo. Si aggiorna l’articolo già online solo se cambia un fatto vero: bilancio, orario, decisione o numero ufficiale. Stesso indirizzo, novità in apertura, ora della prima pubblicazione ferma. A fine ciclo si dice quanti pezzi sono nuovi e quanti sono aggiornamenti. Dettaglio: `automation/prompts/divieto-duplicati.txt`. Il controllo `duplicate_of` non basta e non si aggira con un altro slug.

## Schede scioperi, concerti ed eventi — 15 novembre 2026

Ordine del proprietario. Non scade. Vale per ogni notizia nuova e per ogni aggiornamento, prima di dire che la pubblicazione è conclusa.

Se la notizia parla di uno sciopero, di un concerto o di un evento in Italia, a pagamento o gratuito:

- si cerca la scheda in `/scioperi/` o in `/concerti/`;
- se esiste, si aggiunge il link della notizia e non si crea un duplicato;
- se non esiste e la data è verificata, la scheda si crea subito, con i soli fatti della notizia, e ci si mette il link.

Senza questo passaggio la notizia non è pubblicata. Dettaglio: `PROTOCOLLO-SCHEDE-SCIOPERI-EVENTI.md`.

## Controllo corpo notizia prima del go-live — 8 novembre 2026, sera

Ordine del proprietario. Non scade. Vale per ogni notizia nuova e per ogni aggiornamento, prima del commit.

Si legge il corpo `.art-body`. La notizia non si pubblica se contiene:

- una domanda usata come sezione («Che cosa cambia», «Cosa sappiamo», «Come misurare», «I prossimi passaggi»);
- un box «In sintesi»;
- un riquadro «Attenzione»;
- un badge con colore inline (`style="background:…"`). L’etichetta resta sobria, senza pallino colorato: `Mondo`, `Mondo / Politica`, `Italia / Cronaca`;
- l’iniziale blu gigante. Ogni notizia del lotto dichiara `data-plain-lead="true"`.

Dal 12 novembre 2026 gli H2 e gli H3 sono ammessi se enunciano un fatto. Non si usano come stampo da guida. Il grassetto nel paragrafo non ripete il sottotitolo.

Il pezzo scorre solo a paragrafi. Lo stampo da guida non si aggira cambiando `data-article-format`. `tools/predeploy.py` blocca i file `notizie/` del commit che violano il controllo. Si corregge e si rilancia il gate prima del push.

## Note di metodo — verifica obbligatoria prima di pubblicare, 8 novembre 2026
Prima di ogni pubblicazione si legge il corpo `.art-body` di ogni notizia del pacchetto. Una nota di metodo parla del sito invece che del fatto: «questo testo aggiorna», «senza creare un secondo URL», «questa pagina», «lo stesso indirizzo», «questo articolo integra», «CurioMondo aggiorna» o «aggiornerà», «elementi sostanziali», «voci che saranno escluse». Si cancella. Se c’è un fatto nella stessa frase, si tiene solo il fatto. Non si inventa e non si apre un secondo articolo. Il pezzo non esce finché la nota è nel corpo. Non si cancellano gli usi veri («il sito del ministero», «l’azienda ha già pubblicato il programma»). I casi dubbi si segnalano, non si indovinano. In chat, a fine pacchetto, si dice il vero: o «ho corretto note di metodo in N articoli», con i file, o «nessuna nota di metodo da correggere». Non si scrive la seconda frase se il controllo non è stato fatto. Dettaglio: `automation/prompts/divieto-note-di-metodo.txt`.

## Controllo di scrittura — obbligatorio prima di ogni pubblicazione, 12 novembre 2026

Ordine del proprietario. Non scade. Non si salta, neanche se il pacchetto dice già «controllato». Vale per ogni articolo nuovo e per ogni aggiornamento, prima del commit.

Si legge per intero titolo, sommario e corpo `.art-body`. Si pubblica solo ciò che è scritto bene. Si corregge prima, nello stesso indirizzo, ciò che non va:

- italiano scorretto, frasi senza senso, calchi e parole usate a sproposito;
- ripetizioni: lo stesso fatto, lo stesso consiglio o la stessa frase ricopiati più avanti;
- metadati e note interne finite nel testo (slug, versioni, prompt, «keyword», «non pubblicare», istruzioni all’agente, commenti sul sito);
- numeri, nomi, citazioni e cause non confermati da una fonte. Se un dato non si verifica, si toglie o si formula solo con quello che la fonte dice davvero. Non si inventa per riempire.

Grassetto e sottotitoli, ordine del 12 novembre 2026 sera. Vale da questo momento su ogni articolo nuovo e su ogni aggiornamento:

- Il lettore che scorre solo i passaggi in evidenza deve capire i fatti principali, senza che il pezzo sembri una scheda pubblicitaria.
- I sottotitoli sono H2 e, se serve un livello sotto, H3. Sono già in grassetto per lo stile, dicono un fatto e non una formula («Cosa sappiamo», «Che cosa cambia», «In sintesi»).
- Il grassetto dentro il paragrafo non ripete la stessa informazione del sottotitolo né la stessa informazione in un altro paragrafo.
- Niente grassetto per infilare parole chiave. Niente grassetto su attacchi generici o su frasi che non contengono un fatto.
- Gli articoli già online non si riscrivono tutti solo per aggiungere sottotitoli. Si applica ai pezzi nuovi e a quelli che si stanno correggendo.

In chat, a fine pacchetto, si dice sempre il vero: «tutti gli articoli sono scritti bene», oppure «ho modificato il testo di N articoli», con il file e il motivo. Non si scrive la prima frase se la lettura non è stata fatta.

## Divieto di pubblicare duplicati — 18 ottobre 2026
Prima di ogni notizia leggere `automation/prompts/divieto-duplicati.txt`. Non pubblicare una seconda volta la stessa partita, lo stesso fatto, la stessa anteprima o lo stesso risultato, nemmeno con un titolo diverso. Non pubblicare un’anteprima, una diretta o un orario se l’appuntamento è già passato: o c’è il referto e si dà il risultato, o non si pubblica. Se arrivano informazioni nuove, aggiornare l’articolo già online: stesso indirizzo, ora della prima pubblicazione ferma, card «aggiornamento» in rosso. Nel testo non si parla mai di URL, di «questa pagina» o di come il sito aggiorna: solo i fatti. Il controllo `duplicate_of` in `automation/newsroom/site.py` blocca solo il secondo articolo, non l’aggiornamento.

## Orario già passato — non si pubblica (18 ottobre 2026)
Un’anteprima, una diretta, un orario o un programma non si pubblicano se l’appuntamento è già cominciato o è già finito. Esempio vietato: «alle 12» pubblicato alle 13:44. Se il referto ufficiale c’è, si pubblica il risultato o si aggiorna il pezzo già online. Se il referto non c’è, non si pubblica e non si inventa il punteggio. Vale per ogni notizia futura.

## Categorie della home — mai mescolate
In ogni sezione della homepage (Sport, Politica, Cronaca e le altre) possono comparire solo notizie di quella categoria. Una card di un'altra categoria è un errore bloccante. Dopo ogni pubblicazione rieseguire `node tools/render_home_editorial.js`: aggiorna sezioni, Ultima ora e ticker «Ultime notizie». `tools/predeploy.py` rifiuta la home se una sezione è mista o se il ticker è vuoto.

## Primo piano
Le ultime notizie, in ordine di pubblicazione, occupano sempre il carosello in primo piano. La più recente è la prima slide. Non si lascia una notizia più vecchia davanti a una più nuova. Vale per ogni aggiornamento del feed, qualunque sia il nome del campo data.

## Immagini meteo — correzione dell’editore, 3 ottobre 2026
Le nuove notizie meteo e i loro aggiornamenti non usano più una mappa d’Italia. Creare una nuova illustrazione editoriale IA fotorealistica, dedicata al territorio e alle condizioni descritte nel pezzo, senza scritte, simboli previsionali o dati nei pixel. Non rappresentare come osservati fenomeni soltanto previsti. Restano obbligatori controllo visivo, alt text, didascalia non documentaria e coerenza fra hero, metadati e registro immagini. Le vecchie mappe già pubblicate non si sostituiscono durante un nuovo bollettino. Questa indicazione del proprietario prevale sui riferimenti legacy alla mappa obbligatoria; il contratto completo è nel §14 di `automation/prompts/image-generation-contract.txt`.





## Trigger «notizie-trend-google» — non è un sito nuovo

Se il messaggio contiene `notizie-trend-google`, `trend google` o chiede di cercare i trend e pubblicare: **non creare alcun sito, app, dashboard o progetto App Builder**. CurioMondo è già online su https://curiomondo.it. Eseguire `skills/notizie-trend-google/SKILL.md`: cercare i Google Trends Italia di oggi e pubblicare gli articoli nel repository `Nicaiseaho7/curiomondo1` su `main`.

**Regola scrittura (5 ottobre 2026, fail-closed):** Trends è solo radar. Nel testo pubblico delle notizie **vietato** scrivere di query, Google Trends, ricerche in ascesa, soglie o volumi: solo i fatti della notizia, tono da quotidiano. Nelle Fonti consultate usare i **nomi reali** delle testate, mai «Fonte consultata». Dettaglio: `PROTOCOLLO-SCRITTURA-PROFESSIONALE.md` § Notizie da Google Trends.

## Trigger «approfondimenti-evergreen» — non è un sito nuovo

Se il messaggio contiene `approfondimenti-evergreen`, `guide evergreen` o chiede di pubblicare approfondimenti: **non creare alcun sito, app, dashboard o progetto App Builder**. CurioMondo è già online su https://curiomondo.it. Eseguire `skills/approfondimenti-evergreen/SKILL.md`: creare fino a due guide evergreen collegate alle notizie del giorno e pubblicarle nel repository `Nicaiseaho7/curiomondo1` su `main`.

## Trigger «approfondimenti-da-trend» / curiosità in tendenza — non è un sito nuovo

Se il messaggio contiene `approfondimenti-da-trend`, `curiosità in tendenza`, `approfondimenti da trend`, `query in ascesa` + guida, o chiede guide da Google Trends Italia: **non creare alcun sito nuovo**. Eseguire la skill trend → guide e **obbligatoriamente** `PROTOCOLLO-CURIOSITA-E-APPROFONDIMENTI.md` v1.4 (corpo 2.000–5.000+, criteri 3/5, **max 10 temi** da Trends per ciclo, otto elementi operativi e qualità visiva professionale). Pubblicare in `Nicaiseaho7/curiomondo1` su `main`.

Prima di creare o aggiornare articoli o visual CurioMondo, leggere integralmente, nell'ordine:

1. `PROTOCOLLO-SCRITTURA-PROFESSIONALE.md`
2. `PROTOCOLLO-TITOLI-CTR.md`
3. `PROTOCOLLO-SCOPERTA-NOTIZIE.md`
4. `AI-EDITORIAL-IMAGE-PROTOCOL.md`
5. `automation/prompts/image-generation-contract.txt`
6. `PROTOCOLLO-QUALITA-EDITORIALE-ADSENSE.md`
7. `PROTOCOLLO-REDAZIONE-CORPO.md`
8. `CURIO-MONDO-PROTOCOLLO-MAESTRO.md`
9. `curiomondo-site-manifest.json`

**Curiosità e approfondimenti (obbligatorio, v1.4 — 6 ottobre 2026):** prima di creare o rivedere una **curiosità** o un **approfondimento** (guide evergreen, pagine in `/approfondimenti/`, spiegazioni «che cos’è / come funziona / perché»), leggere integralmente `PROTOCOLLO-CURIOSITA-E-APPROFONDIMENTI.md` **v1.4**. Quel file **prevale** sulle guide brevi, sulle skill 800–1.500 e sul testo superficiale: corpo **2.000–5.000+** parole, criteri di selezione §1, otto elementi §5.1 e qualità visiva §5.2. Box, tabelle e componenti devono usare colori professionali, contrasto WCAG AA, resa light/dark, responsive mobile/desktop e classi condivise. Se manca o non si può rispettare il protocollo, non pubblicare la guida.

Dal 18 novembre 2026 non si raffigura il volto di una persona reale, nemmeno in posa neutra, e non si raffigurano loghi, maglie ufficiali, personaggi protetti da copyright, violenza grafica o documenti che sembrino una prova. Una copertina nuova può mostrare un luogo, un oggetto o un contesto anonimo. Le copertine già online non si rimuovono. Se uno dei file obbligatori manca, interrompere la pubblicazione.

## Prevalenza ricerca notizie — 19 settembre 2026
Per richieste di ultime notizie e per la fase di scoperta dei cicli editoriali, `PROTOCOLLO-SCOPERTA-NOTIZIE.md` è obbligatorio e prevale sulle vecchie priorità che mettono le agenzie prima delle fonti ufficiali o dei documenti primari. La regola delle cinque storie riguarda l’output di scouting richiesto dall’utente e non obbliga a pubblicare contenuti che non superano i gate editoriali.



## Marchio intestazione CurioMondo — obbligatorio e identico su ogni articolo (27 settembre 2026)
Il **nome del sito** in intestazione di **ogni** articolo, presente e futuro, deve essere **sempre e solo** `CurioMondo` (testo concatenato esatto, mai «Curio Mondo», «CM», «curiomondo» o altre varianti).

Markup **canonico obbligatorio** (non semplificare):

```html
<link rel="stylesheet" href="/assets/css/global-header-v275.css?v=633">
…
<a class="cm-global-header__brand" href="/" aria-label="CurioMondo, home"><span aria-hidden="true">Curio<span>Mondo</span></span></a>
<button class="cm-global-header__theme" data-cm-global-theme type="button" aria-label="Attiva modalità scura" aria-pressed="false"><span aria-hidden="true">☾</span></button>
```

- `title` e `publisher` JSON-LD: suffisso/nome **`CurioMondo`**
- Predeploy blocca se il marchio non è esattamente `CurioMondo`
- Violazione = articolo non pubblicabile


## Pensiero con il nome — obbligatorio su ogni notizia (30 settembre 2026)
Ogni pagina in `/notizie/`, presente e futura, chiude con un piccolo riquadro in fondo a `<main>`: «Un pensiero per» e il nome, poi la frase. Non sta nell’header, non è un’immagine e non entra nel corpo della notizia né nel JSON-LD. Dettaglio in `CURIO-MONDO-PROTOCOLLO-MAESTRO.md`.
- Il messaggio è una frase sola, corta, motivazionale ed emotiva, e il senso si capisce subito. Le frasi stanno in `assets/data/frasi-nome.json`: si usa la prima non ancora pubblicata.
- Nome e frase si fissano alla prima pubblicazione e non cambiano negli aggiornamenti. Non si riusa la stessa frase.
- I nomi sono i **3.000 più usati in Italia**, in `assets/data/nomi-italiani.json`, dal più diffuso. La notizia nuova prende il primo nome non ancora usato. Si ricomincia solo a elenco esaurito, mai prima di 40 notizie.
- Non va in homepage, biblioteca, curiosità o pagine istituzionali.
- Senza questo blocco la notizia non è pubblicabile.

## Sottotitoli H2 e H3 — 12 novembre 2026, sera

Ordine del proprietario. Sostituisce il divieto del 27 settembre.

Nelle notizie si usano sottotitoli H2 e, quando serve, H3. Devono essere visivamente distinti, naturalmente in grassetto, e dire un fatto. Vietati gli stampi «Cosa sappiamo», «Che cosa cambia», «In sintesi», «I prossimi passaggi». Il grassetto nel testo non ripete il sottotitolo, non si ripete da un paragrafo all’altro e non serve a infilare parole chiave. Non si evidenziano le frasi introduttive generiche. Chi scorre solo l’evidenziato deve ricostruire la notizia, senza effetto da scheda pubblicitaria. Gli articoli già online non si riscrivono in blocco: la regola vale per i pezzi nuovi e per quelli in correzione.

## Divieto fonti nel corpo — 27 settembre 2026 (fail-closed)
**Mai** inserire nel corpo dell'articolo (`.art-body`) righe o paragrafi `Fonte: …`, `Fonti: …`, elenchi di testate a fine pezzo o formule equivalenti. Le fonti con link stanno **solo** nella sezione **«Fonti consultate»** (`.art-sources`) sotto l'articolo. L'attribuzione nel testo, se indispensabile, è solo narrativa («secondo il comunicato FIGC…»), mai una riga `Fonte:`. Violazione = articolo non pubblicabile. Vedi `PROTOCOLLO-REDAZIONE-CORPO.md` e `PROTOCOLLO-SCRITTURA-PROFESSIONALE.md`.

## Regola editoriale articoli v317 — superata per la scrittura da v502
Ogni articolo segue `PROTOCOLLO-SCRITTURA-PROFESSIONALE.md` per il testo pubblico e il protocollo 4.0 in `PROTOCOLLO-QUALITA-EDITORIALE-ADSENSE.md` per gate di rischio, originalità e AdSense. Piramide invertita; lead con le 5 W quando note; nessuna ripetizione, prima persona, enfasi, riempitivo, elenco di fonti nel corpo o nota interna. La lunghezza dipende dalla materia verificata, non da una quota. È vietato spiegare parole difficili nel corpo della notizia: usare un lessico chiaro oppure creare o collegare una pagina di approfondimento quando serve. Se manca materia verificata, l'esito è `NON PUBBLICARE — motivo`.

## Gate di pubblicazione completa — obbligatorio
Un articolo non deve mai essere considerato pubblicato soltanto perché il file HTML esiste nel repository. La pubblicazione è completa soltanto quando, nello stesso ciclo:

- è presente una nuova immagine editoriale IA dedicata, validata e collegata a hero, `og:image` e `NewsArticle.image`;
- sono aggiornati homepage o listing editoriale previsto, archivio, ricerca, feed, sitemap e News Sitemap quando pertinente;
- canonical e dati strutturati sono coerenti con l'URL pubblico;
- `python3 tools/predeploy.py` termina con exit code 0;
- il corpo non contiene note di metodo. Prima del push si legge `.art-body` e si cancellano «questo testo aggiorna», «senza creare un secondo URL», «questa pagina», «lo stesso indirizzo», «questo articolo integra», «CurioMondo aggiornerà», «elementi sostanziali» e «voci che saranno escluse». Si tiene il fatto, non la frase sul sito. Vale `automation/prompts/divieto-note-di-metodo.txt`;
- dopo il deploy, l'URL pubblico dell'articolo e l'immagine hero rispondono correttamente e la notizia compare nelle superfici editoriali previste.

Se uno qualunque di questi punti manca, segnalare la pubblicazione come **incompleta** e non dichiararla conclusa.

## Integrità tecnica e verifica automatica — obbligatorio

- Prima di ogni commit editoriale eseguire `python3 tools/repository_integrity_gate.py`. Dopo la sincronizzazione di tutte le superfici eseguire anche `python3 tools/predeploy.py`; entrambi devono terminare con exit code 0 prima del push.
- Il gate di integrità deve validare UTF-8 e sintassi di tutti i JSON, le superfici pubbliche obbligatorie e le firme reali delle immagini editoriali. Un file troncato, binario al posto di testo o con estensione falsa blocca il deploy.
- Netlify ripete il gate prima e dopo ogni rigenerazione della build. Nessun errore di decodifica può essere ignorato o sostituito silenziosamente.
- Dopo il push, controllare l'URL pubblico dell'articolo, immagine hero, homepage, categoria, archivio, feed, sitemap e News Sitemap. Un commit presente su GitHub non equivale a una pubblicazione riuscita.
- Dopo ogni pubblicazione eseguire anche `python3 tools/verify_live_publication.py --slug SLUG --title "TITOLO"`. Il controllo deve decodificare come UTF-8 e JSON il file live `assets/data/home-feed-v210.json` e confermare la presenza degli asset `home-allocation-v504.js`, `home-sections-v504.js` e `home-sections-v504.css`. Un feed remoto troncato o binario è bloccante perché lascia visibile il vecchio fallback della homepage.
- Dichiarare `PUBBLICATO` soltanto quando tutti i controlli live rispondono correttamente e contengono il nuovo slug. In caso contrario diagnosticare, autoriparare e rieseguire l'intero ciclo senza chiedere una nuova autorizzazione editoriale.

## Regola approfondimenti coerente
Nessun glossario o gancio didascalico è obbligatorio dentro la notizia. Un approfondimento autonomo va creato o collegato **solo quando aggiunge valore durevole, non ridondante e realmente utile**. Se esiste già una guida equivalente, collegarla invece di crearne una nuova. Le spiegazioni tematiche necessarie vivono nella pagina dedicata; la notizia resta concentrata sui fatti.

## Protocollo curiosità e approfondimenti — v1.4 (6 ottobre 2026)
**Obbligatorio e fail-closed.** File: `PROTOCOLLO-CURIOSITA-E-APPROFONDIMENTI.md` (v1.4).

- Vietati contenuti brevi, superficiali, generici o da «scheda informativa».
- Obiettivo: articolo editoriale premium (spiegazione, origine, contesto, cause, funzionamento, dati, falsi miti, limiti di ciò che non si sa).
- **Lunghezza corpo (obbligatoria):** standard **2.000–3.500** parole; premium **3.500–5.000+**; minimo assoluto **1.800** di sostanza. Sotto soglia o solo filler → non pubblicare. Prevale sulle fasce 800–1.500 di skill/template obsoleti.
- **Selezione temi:** non solo Trends in ascesa. Serve almeno 3/5 di: volume (rising o stabile), intento capire/sapere, meccanismo da spiegare, fonte primaria, utilità a 6 mesi. Priorità: soldi/tasse, salute, legge/burocrazia, scienza, storia/cultura.
- **Max 10 guide da Trends per ciclo** (v1.1.1). Homepage rail: max **10** card in evidenza (le più recenti); le altre restano in index `/approfondimenti/`.
- Ricerca reale su fonti primarie prima di scrivere; box «In sintesi» iniziale 3–4 punti; almeno una tabella HTML; paragrafi brevi; H2/H3 su intenti reali; interruzioni editoriali naturali circa ogni 250–300 parole; FAQ finali 3–5 con JSON-LD coerente quando ammissibile; fonti solo in `.art-sources`.
- Inserire normalmente 2–3 link contestuali CurioMondo con anchor descrittive e URL canonici verificati. Se il catalogo non offre due destinazioni pertinenti, non forzare e registrare l'eccezione. Vietati link farm e reciprocità automatica.
- Autore/redazione, metodo, date reali, fonti e disclosure devono essere tracciabili. Per YMYL: limiti, incertezze e disclaimer specifico; nessuna promessa di ranking, rich result, CTR o rendimento.
- Layout, design e scrittura formano un unico gate: box e tabelle leggibili con palette professionale, contrasto WCAG AA, tema chiaro/scuro e verifica visuale mobile/desktop.
- Prevale sulle guide corte e sulle abitudini da chatbot. Non sostituisce AdSense, immagini, marchio e gate tecnici.
- Prompt corto di ciclo: §16 del protocollo.

## Regola permanente v470 — evergreen sotto l’articolo
Ogni approfondimento evergreen deve comparire **sotto ogni notizia che lo riguarda**, nel blocco visibile `.cm-evergreen-reader` (kicker, titolo, anteprima, `Leggi l’approfondimento →`). Non basta l’indice `/approfondimenti/` né una card in `curio-related`. Posizione: subito dopo `.art-body`. Massimo due blocchi per articolo. Un approfondimento senza almeno un blocco sotto un articolo correlato non è pubblicato.

## Deploy Netlify — nessun build command, nessun netlify.toml

**Data:** 23 settembre 2026 — obbligatorio.

CurioMondo e un sito statico: Netlify deve limitarsi a pubblicare la cartella.
`netlify.toml` e `requirements-netlify.txt` non devono esistere nel repository,
coerentemente con il divieto gia previsto dal protocollo maestro.

Il 22 settembre un build command in `netlify.toml` installava Python e lxml e
poi eseguiva quattro gate dentro la build. Ha bloccato i deploy per un giorno —
quattordici commit fra riparazioni e deploy forzati — e con essi dodici articoli
gia conformi: i gate passavano, la build no. Una pipeline dentro il deploy e una
macchina in piu che puo guastarsi, e quando si guasta non pubblica niente.

I controlli restano obbligatori ma **prima del push**, dove un errore ferma
l'articolo sbagliato invece dell'intero sito:

    python3 tools/repository_integrity_gate.py
    python3 tools/adsense_deploy_gate.py
    python3 tools/predeploy.py

`tools/pubblica_articolo.py` li esegue gia tutti e tre a ogni pubblicazione.

### Rilasci a lotti e ora di prima pubblicazione

Per più notizie nello stesso rilascio, preparare e controllare le singole bozze,
scrivere le pagine, poi sincronizzare le superfici e avviare i tre gate **una
sola volta sul lotto completo**. Se il trasferimento degli asset su GitHub è
lento, caricare prima le immagini; fissare `datePublished` e `dateModified`
all'ora del rilascio, rigenerare home, archivio, ricerca, feed e sitemap, ed
eseguire i gate immediatamente prima del commit/push. L'ora della bozza non è
la prima pubblicazione. Conservare l'ordine delle notizie del lotto e verificare
il sito live dopo il deploy. Non spostare i gate dentro la build Netlify.

### Ultima ora — orario reale (16 novembre 2026)
Ogni notizia tiene l’orario reale di pubblicazione. Non si spostano più gli orari per distanziarli. Nel riquadro **Ultima ora** non si mostra l’ora né la categoria. La scritta «Ultima ora» sta a sinistra, bianca su fondo rosso. Non c’è la riga nel riquadro e non c’è il segno «Nuova». La prima notizia ha il puntino che lampeggia. L’ora resta sull’articolo, nel dato strutturato, nella News Sitemap e nel feed.

## Immagini forze dell’ordine — niente targhe (27 settembre 2026)
Nelle illustrazioni di auto di **Carabinieri, Polizia, Guardia di Finanza, ambulanza, vigili del fuoco** **non** inserire mai targhe (neppure inventate o sfocate leggibili). Paraurti pulito, senza riquadro targa. Vale anche per veicoli esteri di polizia.


## Vietati i commenti sul sito dentro la notizia — permanente, 20 ottobre 2026

Ordine del proprietario. Non scade. Prevale su ogni bozza, pacchetto e aggiornamento.

Nel corpo di una notizia è vietato spiegare come funziona il sito. Vietato, in qualunque variante:

- «Questa pagina aggiorna l’articolo… senza creare una nuova URL»
- «Aggiornamento del [data]. Questo articolo integra gli sviluppi… mantenendo la URL originale»
- «CurioMondo aggiornerà / manterrà / terrà aggiornata questa pagina» o «questa stessa URL»
- «Questa pagina sarà corretta se una fonte primaria…»
- «I prossimi elementi sostanziali saranno…»
- «Eventuali voci circolate online saranno escluse…»
- «CurioMondo segue il caso», «non pubblica dettagli», «aggiorneremo solo con fonti»

L’articolo racconta solo i fatti. L’unico segnale di un aggiornamento è il badge rosso «aggiornamento» sulla card. Dall’8 novembre 2026 la verifica è obbligatoria prima della pubblicazione, anche sulle varianti «questo testo aggiorna» e «senza creare un secondo URL»: si cancellano e il pezzo non esce finché sono nel corpo. Dettaglio: `automation/prompts/divieto-note-di-metodo.txt`.


## Immagini incidenti / morti sul lavoro — vietati rottami e scene macabre (27 settembre 2026)

Nelle hero e illustrazioni di **notizie su incidenti stradali, morti sul lavoro, cantieri, investimenti, incidenti autostradali**:
- **MAI** auto rovesciate, carcasse, lamiere contorte, vetri infranti in primo piano, sangue, corpi, barelle, scene di soccorso gore o “re-enactment” spettacolari dell’incidente.
- **Sì** a immagini sobrie di contesto: cantiere segnalato, coni e luci, tratto di strada vuoto, barriere, autostrada di notte **senza** veicolo incidentato.
- Niente targhe (anche inventate) su qualsiasi veicolo.
- Tone: documentario, rispettoso della vittima, non tabloid.

Violazione = rigenerare l’immagine e aggiornare hero/og prima del go-live. **Non deve più succedere.**
