# Resurskollen

Resurskollen is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://resurskollen.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/resurskollen

> Jordens naturresurser. Titta på bilden och tryck på det som stämmer – vad saker är gjorda av, vilken resurs som används på en plats och hur användningen förändrar landskapet. Geografi åk 4–6.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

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

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
