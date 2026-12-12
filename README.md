# Resurskollen

Jordens naturresurser. Titta på bilden och tryck på det som stämmer – vad saker är gjorda av, vilken resurs som används på en plats och hur användningen förändrar landskapet. Geografi åk 4–6.

![Resurskollen](public/kort.png)

**Spela:** https://resurskollen.skolappar.org · **På Skolappar:** [skolappar.org/app/resurskollen](https://www.skolappar.org/app/resurskollen) · öppen källkod (MIT)

## Om appen

Resurskollen tränar jordens naturresurser. En scen ritas upp och eleven trycker på det av tre kort som stämmer. Frågan står skriven och läses också upp.

Tre nivåer, fem uppgifter i varje:
• Nivå 1 – Vad är saken gjord av? Trä från skogen (en stol), glas av sand och mineraler (en flaska), bomull från odlingsmark (en tröja), koppar från en gruva (en kabel) och vatten (en sjö).
• Nivå 2 – Vilken naturresurs används här? En gruva ger metaller och mineraler, odlingsmark ger mat, skogsbruk ger trä, ett vattenkraftverk gör el av strömmande vatten och en oljekälla ger olja.
• Nivå 3 – Hur påverkas landskapet? Ett kalhygge ger erosion, ett dagbrott lämnar ett stort hål, en damm stoppar fiskens vandring, överbetning gör marken bar och konstbevattning kan tömma sjöar och göra jorden salt.

Ett rätt svar ger en stjärna om det kom på första försöket; ett fel kostar ingen stjärna. Efter ett fel kommer en uppmaning att titta igen, efter två försök pulserar rätt kort. All text finns också skriven, så appen fungerar med ljudet avstängt.

Appen lär: att känna igen vilka naturresurser vardagssaker och platser bygger på, och hur människors användning av dem förändrar landskapet och livsmiljöerna.

## Läroplanen

Resurskollen följer Lgr22 och tränar det här centrala innehållet:

- **Geografi, åk 4–6 – Geografiska förhållanden, mönster och processer:** Jordens naturresurser, till exempel vatten, odlingsmark, skogar och mineraler. Var på jorden olika naturresurser finns och hur människors användning av resurserna påverkar landskapet och människans livsmiljöer. (GE.4-6.1.2)

## Om Skolappar

Resurskollen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Resurskollen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
