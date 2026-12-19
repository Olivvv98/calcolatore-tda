/* =====================================================
   LISTINI TDA – unica fonte dei prezzi del calcolatore.
   Ci sono due listini: 'nuovo' (in vigore) e 'vecchio'. In cima alla pagina si sceglie quale usare.
   Per cambiare un prezzo modifica il numero e salva (Commit changes).
   Aggiorna anche la data in 'versione' del listino che hai cambiato.
   ===================================================== */

// Elenco a tendina dell'istruttore (ordinato in automatico). Per aggiungerne uno per tutti, scrivilo qui.
// Dall'app si può anche aggiungere un istruttore nuovo, ma resta solo su quel dispositivo.
const ISTRUTTORI = [
  'Alessandro Cossu',
  'Alessandro De Filippi',
  'Teofilo Loi',
  'Stefano Mirabella',
  'Mauro Mostallino',
  'Simone Pellitteri',
  'Nicola Molino',
  'Antonio Olivieri'
];
const METODI = ['Contanti','Bonifico'];
const SCONTI = [5,10,15];

const LISTINI = {

  /* ---------- LISTINO NUOVO ----------
     Pacchetti "tutto incluso" (ingresso, assicurazione, armi, protezioni, istruttore).
     Su misura, lezione privata e solo linea: ingresso e assicurazione 25 €, cioè 20 € + 5 € di tesseramento
     (20 € se il cliente è già tesserato). I colpi si vendono solo nei tagli (nessun prezzo a colpo). */
  nuovo: {
    nome: 'Nuovo',
    versione: '19/12/2026',
    daConfermare: ['Ingresso e assicurazione uguale per tutti i campi, anche per “Altro campo”'],
    note: ['Il .308 è soggetto a disponibilità: ce n’è uno solo, va verificato con lo staff.'],
    etichettaIngresso: 'Ingresso e assicurazione',
    tesseramento: 5,
    campi: [
      {id:'orroli', nome:'Orroli', ingresso:20},
      {id:'sinnai', nome:'Sinnai', ingresso:20},
      {id:'altro',  nome:'Altro campo', ingresso:20}
    ],
    pacchetti: [
      {id:'',        nome:'Nessun pacchetto (su misura)', sigla:'', prezzo:0},
      {id:'STARTER', nome:'Starter',       sigla:'Starter',       prezzo:59,  incluso:true,
        contenuto:'35 colpi: 20 .22 LR, 5 9x21, 5 .223 o 7,62, 5 cal. 12'},
      {id:'BASIC',   nome:'Basic',         sigla:'Basic',         prezzo:89,  incluso:true,
        contenuto:'60 colpi: 30 .22 LR, 10 9x21, 10 .223 o 7,62, 10 cal. 12'},
      {id:'DELTA',   nome:'Delta',         sigla:'Delta',         prezzo:119, incluso:true,
        contenuto:'50 colpi: 10 9x21, 15 .223, 15 7,62x39, 5 cal. 12, 5 .308; con i gong in acciaio'},
      {id:'ECHO',    nome:'Echo',          sigla:'Echo',          prezzo:159, incluso:true,
        contenuto:'95 colpi: 20 9x21, 30 .223, 30 7,62x39, 10 cal. 12, 5 .308; con i gong in acciaio e le sagome in movimento'},
      {id:'SPECIAL', nome:'Special Ops',   sigla:'Special Ops',   prezzo:219, incluso:true,
        contenuto:'135 colpi: 30 9x21, 40 .223, 40 7,62x39, 15 cal. 12, 10 .308'},
      {id:'MASTER',  nome:'Master Gunner', sigla:'Master Gunner', prezzo:299, incluso:true,
        contenuto:'190 colpi: 40 9x21, 60 .223, 60 7,62x39, 15 cal. 12, 15 .308; sessione estesa con istruttore dedicato, tutte le postazioni speciali, sagoma firmata e foto ricordo'},
      {id:'LEZ',     nome:'Lezione privata',    sigla:'Lezione',            prezzo:30, orario:true},
      {id:'LINEA',   nome:'Solo linea di tiro', sigla:'Solo linea di tiro', prezzo:20,
        contenuto:'Arma e munizioni proprie'},
      {id:'ACC',     nome:'Accompagnatore che non spara', sigla:'Accompagnatore', prezzo:5, incluso:true,
        contenuto:'Solo tesseramento'}
    ],
    // senza "colpo": i colpi si vendono solo nei tagli indicati
    calibri: [
      {id:'22',  nome:'.22',   tagli:{10:7,20:10,40:18}},
      {id:'9',   nome:'9x21',  tagli:{5:7,10:10,20:18}},
      {id:'223', nome:'.223',  tagli:{5:10,10:15,20:30,40:55}},
      {id:'762', nome:'7,62',  tagli:{5:10,10:15,20:30,40:55}},
      {id:'12',  nome:'12x70', tagli:{5:9,10:15}},
      {id:'308', nome:'.308',  tagli:{5:15,10:25,15:35,20:45}}
    ],
    scontiPercentuali: SCONTI,
    metodi: METODI,
    istruttori: ISTRUTTORI
  },

  /* ---------- LISTINO VECCHIO ---------- */
  vecchio: {
    nome: 'Vecchio',
    versione: '26/11/2026',
    daConfermare: ['Prezzi a colpo per le quantità fuori taglio', 'Ingresso al campo di Sinnai'],
    note: [],
    etichettaIngresso: 'Ingresso',
    tesseramento: 5,
    campi: [
      {id:'orroli', nome:'Orroli', ingresso:15},
      {id:'sinnai', nome:'Sinnai', ingresso:0},
      {id:'altro',  nome:'Altro campo', ingresso:null}
    ],
    pacchetti: [
      {id:'',      nome:'Nessun pacchetto', sigla:'', prezzo:0},
      {id:'A',     nome:'A', sigla:'A', prezzo:35},
      {id:'B',     nome:'B', sigla:'B', prezzo:60},
      {id:'C',     nome:'C', sigla:'C', prezzo:80},
      {id:'DELTA', nome:'Delta', sigla:'Delta', prezzo:50},
      {id:'ECHO',  nome:'Echo', sigla:'Echo', prezzo:85},
      {id:'LEZ',   nome:'Lezione privata', sigla:'Lezione', prezzo:25, orario:true},
      {id:'LINEA', nome:'Solo linea di tiro', sigla:'Solo linea di tiro', prezzo:0}
    ],
    calibri: [
      {id:'22',  nome:'.22',   tagli:{10:5,20:10,40:17},            colpo:0.5},
      {id:'9',   nome:'9x21',  tagli:{5:5,10:10,20:17},            colpo:1},
      {id:'223', nome:'.223',  tagli:{5:10,10:20,20:30,40:50},      colpo:2},
      {id:'762', nome:'7,62',  tagli:{5:10,10:20,20:30,40:50},      colpo:2},
      {id:'12',  nome:'12x70', tagli:{5:8,10:14},              colpo:2},
      {id:'308', nome:'.308',  tagli:{5:15,10:25,15:35,20:40}, colpo:3}
    ],
    scontiPercentuali: SCONTI,
    metodi: METODI,
    istruttori: ISTRUTTORI
  }
};

// listino proposto all'inizio di una nuova giornata
const LISTINO_PREDEFINITO = 'nuovo';
