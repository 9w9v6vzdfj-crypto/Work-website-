/* =====================================================================
   DATI DELLA DITTA
   ---------------------------------------------------------------------
   Questo è l'unico punto da modificare quando avrete nome e contatti.
   Cambia solo il testo tra le virgolette "...".
   ===================================================================== */
const DITTA = {
  nome: "Nome Ditta",
  telefono: "000 000 0000",        // come vuoi che appaia sul sito
  whatsapp: "390000000000",        // solo numeri, con 39 davanti, senza + né spazi
  email: "info@esempio.it",
  zona: "la tua zona",             // es. "Bologna e provincia"
  piva: "00000000000"
};

/* ---------- SERVIZI (sezione "Cosa facciamo") ---------- */
const SERVIZI = [
  { titolo: "Imbiancature", testo: "Pittura di interni con preparazione accurata dei fondi: stuccatura, rasatura, isolante e due mani di finitura.", icona: "rullo" },
  { titolo: "Finiture decorative", testo: "Stucco veneziano, spatolati, velature, effetto cemento e decori a stencil, provati prima su campione.", icona: "spatola" },
  { titolo: "Ristrutturazioni d'interni", testo: "Rinnovo completo di stanze e appartamenti, coordinando le diverse lavorazioni con un unico referente.", icona: "casa" },
  { titolo: "Cartongesso", testo: "Controsoffitti, velette, pareti divisorie e nicchie con luci integrate.", icona: "pannello" },
  { titolo: "Trattamenti antimuffa", testo: "Pulizia e risanamento delle pareti con prodotti specifici, poi pittura traspirante.", icona: "goccia" },
  { titolo: "Carta da parati", testo: "Posa di carte e tessuti da parati, con preparazione della parete e giunte allineate.", icona: "rotolo" }
];

/* ---------- FINITURE (sezione "Finiture decorative") ---------- */
const FINITURE = [
  { nome: "Stucco veneziano", testo: "Superficie liscia e lucida, con profondità e riflessi. Adatto a soggiorni e ingressi.", classe: "t-veneziano" },
  { nome: "Spatolato", testo: "Passate di spatola sovrapposte che creano movimento e sfumature.", classe: "t-spatolato" },
  { nome: "Effetto cemento", testo: "L'aspetto del cemento grezzo, con il calore di una finitura a mano.", classe: "t-cemento" },
  { nome: "Velature", testo: "Colore trasparente steso a più strati per un effetto morbido e antico.", classe: "t-velatura" },
  { nome: "Carta da parati", testo: "Motivi, texture e tessuti per una parete protagonista.", classe: "t-carta" },
  { nome: "Decori e stencil", testo: "Fasce, cornici e motivi ripetuti dipinti a mano o con mascherine.", classe: "t-stencil" }
];

/* ---------- GALLERIA LAVORI ----------
   Quando avrete le foto:
   1. mettetele nella cartella "foto" (es. foto/soggiorno.jpg)
   2. aggiungete una riga qui sotto, così:
      { foto: "foto/soggiorno.jpg", testo: "Soggiorno, stucco veneziano" },
   Finché la lista è vuota il sito mostra dei riquadri segnaposto. */
const LAVORI = [
];
