# Inskick – Resurskollen (katalogen)

- **Titel:** Resurskollen
- **URL:** https://resurskollen.shipholm.dev
- **Skapare:** Magnus Froste
- **Status:** pending
- **Kategorier:** Samhälle (ämne) · 3–6 (årskurs) · Öva (typ) · Alla enheter (enhet)
- **Lgr22:** GE.4-6.1.2
- **Bild:** 1200×900, spelmoment (stolen i nivå 1 med de tre korten)

## Kort beskrivning (description)
Jordens naturresurser. Titta på bilden och tryck på det som stämmer – vad saker är gjorda av, vilken
resurs som används på en plats och hur användningen förändrar landskapet. Geografi åk 4–6.

## Lång beskrivning (long_description)
Resurskollen tränar jordens naturresurser. En scen ritas upp och eleven trycker på det av tre kort
som stämmer. Frågan står skriven och läses också upp.

Tre nivåer, fem uppgifter i varje:
• Nivå 1 – Vad är saken gjord av? Trä från skogen (en stol), glas av sand och mineraler (en flaska),
  bomull från odlingsmark (en tröja), koppar från en gruva (en kabel) och vatten (en sjö).
• Nivå 2 – Vilken naturresurs används här? En gruva ger metaller och mineraler, odlingsmark ger mat,
  skogsbruk ger trä, ett vattenkraftverk gör el av strömmande vatten och en oljekälla ger olja.
• Nivå 3 – Hur påverkas landskapet? Ett kalhygge ger erosion, ett dagbrott lämnar ett stort hål, en
  damm stoppar fiskens vandring, överbetning gör marken bar och konstbevattning kan tömma sjöar och
  göra jorden salt.

Ett rätt svar ger en stjärna om det kom på första försöket; ett fel kostar ingen stjärna. Efter ett
fel kommer en uppmaning att titta igen, efter två försök pulserar rätt kort. All text finns också
skriven, så appen fungerar med ljudet avstängt.

Appen lär: att känna igen vilka naturresurser vardagssaker och platser bygger på, och hur människors
användning av dem förändrar landskapet och livsmiljöerna.

## Koppling till Lgr22 (get_curriculum, ordagrant)
- **GE.4-6.1.2** – "Jordens naturresurser, till exempel vatten, odlingsmark, skogar och mineraler.
  Var på jorden olika naturresurser finns och hur människors användning av resurserna påverkar
  landskapet och människans livsmiljöer."

## Teknik
Statisk app (HTML/CSS/JS, ingen byggkedja). Alla scener ritas i kod (SVG) – inga bildfiler, ingen
tredjeparts-CDN. Allt ljud är inspelat (sv-SE-SofieNeural, rate −4 %), 38 mp3. Ingen talsyntes i
koden (`grep -c speechSynthesis` = 0). Ingen inloggning, inga annonser, inga länkar ut, inga
tredjepartsskript utom `https://www.skolappar.org/kotten.js`.
