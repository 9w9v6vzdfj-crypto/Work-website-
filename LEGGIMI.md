# Sito della ditta: guida rapida

Sito vetrina per una ditta di ristrutturazioni specializzata in imbiancature e decorazioni.
È un sito "statico": niente database e niente server da gestire. Si può pubblicare gratis (vedi sotto).

## I file

| File | A cosa serve | Va modificato? |
|---|---|---|
| `dati-ditta.js` | Nome, telefono, email, zona, P.IVA, elenco servizi, finiture, foto dei lavori | **Sì, è l'unico file da toccare di solito** |
| `index.html` | La pagina principale, con i testi delle sezioni | Solo per cambiare titoli e frasi |
| `style.css` | Colori, caratteri, impaginazione | Solo per cambiare i colori (righe in alto) |
| `script.js` | Fa funzionare la pagina | No |
| `privacy.html` | Bozza di informativa privacy | Da completare con un consulente |

## Cose da fare prima di pubblicare

1. **Scegliere il nome** e scriverlo in `dati-ditta.js` alla riga `nome: "..."`.
2. Inserire **telefono, WhatsApp, email, zona e P.IVA** nello stesso file.
   La P.IVA sul sito di un'azienda italiana è obbligatoria.
3. **Fotografare i lavori** (prima/dopo), metterli nella cartella `foto/` e aggiungerli alla lista `LAVORI`.
   Le texture delle finiture ora sono solo disegni: delle foto vere convincono molto di più.
4. Far controllare `privacy.html`.

## Il modulo contatti

Un sito statico non può spedire email da solo. Per ora il modulo apre il programma di posta
del visitatore con il messaggio già scritto. Funziona, ma chi non ha un programma di posta
configurato (succede spesso da computer) non riesce a inviare.
Più avanti si può collegare un servizio come Formspree o Netlify Forms, che spedisce le richieste
alla vostra email.
