# Calcolatore TDA

Pagina web per gli istruttori di Tactical Defence Academy: calcola gli importi dal listino e prepara il messaggio per il registro attività.

## File

| File | A cosa serve |
|---|---|
| `index.html` | La pagina del calcolatore |
| `listino.js` | **I listini prezzi** (nuovo e vecchio). È l’unico file da modificare quando cambiano i prezzi |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Icona e nome quando la pagina viene aggiunta alla schermata Home |

## Listino nuovo e vecchio

Il listino si sceglie **per ogni partecipante**, nella sua scheda (“Listino prezzi”: Nuovo / Vecchio), così nella stessa giornata si possono avere persone sul listino nuovo e altre sul vecchio. Un nuovo partecipante parte con il listino e l’attività dell’ultimo inserito (il primo parte con il nuovo). Nel messaggio per il registro i partecipanti sul listino vecchio hanno la nota “Listino vecchio”. In fondo alla pagina ci sono le tabelle prezzi di tutti e due i listini.

- **Nuovo:** pacchetti Starter, Basic, Delta, Echo, Special Ops e Master Gunner, tutti “tutto incluso” (ingresso, assicurazione e tesseramento nel prezzo). Su misura, lezione privata e solo linea: ingresso e assicurazione 25 € (20 € di ingresso + 5 € di tesseramento, quindi 20 € se il cliente è già tesserato). I colpi si vendono solo nei tagli del listino: una quantità che non si ottiene sommando i tagli (per esempio 15 colpi di .22) viene segnalata.
- **Vecchio:** i prezzi usati fino ad ora (pacchetti A, B, C, Delta, Echo, ingresso per campo, prezzo a colpo fuori taglio).

Se si cambia listino a un partecipante, il suo pacchetto torna a “Nessun pacchetto” quando non esiste nell’altro listino, e la tariffa oraria della lezione segue il nuovo listino (se non era stata modificata a mano). Una giornata salvata prima di questa modifica passa a ogni partecipante con il listino che aveva.

## Come aggiornare un prezzo

1. Apri `listino.js` su GitHub e clicca sull’icona della matita.
2. Cerca il listino giusto (`nuovo` o `vecchio`), cambia il numero (per esempio `prezzo:85` → `prezzo:90`) e aggiorna la data in `versione` di quel listino.
3. Clicca **Commit changes**.
4. Dopo qualche minuto la pagina online usa il nuovo listino.

Nel listino si usano il punto per i decimali (`0.5`) e la virgola per separare le voci: non cancellarle. Nel listino nuovo i calibri non hanno `colpo`: è voluto, perché i colpi si vendono solo a tagli.

## Aspetto e uso su telefono, tablet e computer

La pagina si adatta allo schermo, e ogni scheda partecipante si adatta alla propria larghezza:

- **Telefono:** una colonna, barra fissa in basso con contanti da consegnare e bonifici.
- **Tablet:** una colonna più larga, con più campi affiancati (colpi extra su due colonne, sconto e buono regalo vicini).
- **Computer:** due colonne. A sinistra giornata e partecipanti, a destra riepilogo e messaggio, che restano sempre in vista.
- **Tema:** segue quello del dispositivo (chiaro o scuro).

Funzioni utili: i **tagli dei colpi sono pulsanti** (un tocco aggiunge quel taglio, i pulsanti − e + restano per le correzioni), le **schede si comprimono** (con “Comprimi tutti” quando i partecipanti sono molti) e mostrano una riga di sintesi con attività e importo, le **cifre scorrono** quando cambiano (non succede se il dispositivo chiede meno animazioni).

## Istruttori

L’istruttore si sceglie da un elenco a tendina, ordinato in automatico. Per aggiungerne uno **per tutti** scrivi il nome in `listino.js`, nella lista `istruttori`.

Dall’app si può anche scegliere “＋ Aggiungi un nuovo istruttore…”: il nome resta solo su quel dispositivo (e si può togliere dall’elenco con “Rimuovi questo istruttore”).

## Pagamenti

Per ogni partecipante, la sezione Pagamento è in due passaggi:

1. **Chi paga?** Il partecipante stesso oppure un altro partecipante della giornata (per esempio un genitore che paga per un figlio).
2. **Come paga?** Contanti, Bonifico oppure Contanti + bonifico. In quest’ultimo caso si indicano i contanti e il resto va in automatico a bonifico.

Il pulsante in basso e il riepilogo mostrano i contanti da consegnare e i bonifici incassati.

## Dati

La pagina non invia dati a nessun server. La giornata in corso resta salvata solo nel browser del dispositivo finché non si preme “Nuova giornata”.
