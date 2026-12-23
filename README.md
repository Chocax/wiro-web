<div align="center">

<img src="public/favicon.svg" width="76" alt="Wiro" />

# Wiro

### Money that follows instructions.
**Dinero que sigue instrucciones.**

Tell your money what it is for. Wiro makes sure it does exactly that.

**[Visit the site](https://wiro-web.vercel.app)** · **[Watch the video](https://wiro-web.vercel.app/#video)** · [Español](README.es.md)

<br />

<a href="https://wiro-web.vercel.app/?lang=en"><img src="docs/split-en.webp" alt="Wiro home page: dragging the bar splits US$500 between rent, groceries and school, and both phones update instantly" width="100%" /></a>

<sub>Drag the bar on the site: both phones update live.</sub>

</div>

<br />

## The video

<a href="https://wiro-web.vercel.app/?lang=en#video"><img src="docs/launch-en.webp" alt="Excerpt from the Wiro launch video" width="100%" /></a>

48 seconds, in [English](public/video/launch-en.mp4) and [Spanish](public/video/launch-es.mp4). The site plays the one for the active language, with the team's campaign video below it.

## The problem

Millions of people work abroad to support their families. In 2024 migrants sent around **US$685 billion** home to low and middle income countries, and a traditional transfer still costs **more than 6%** on average. Once the money arrives, the sender has no say over how it is used.

At home the same thing happens with our own money: we make a plan, and then willpower, forgotten payments and middlemen get in the way.

## The idea

**Wiro puts instructions inside your money.** You decide what every part is for, and the money follows those rules on its own.

<table>
<tr>
<td width="50%" valign="top">

### For your family, in any country
Send money home and say what each part is for. Rent goes only to the landlord, groceries only to supermarkets, and school straight to tuition. It arrives in seconds, in local currency, for much less than a traditional transfer.

</td>
<td width="50%" valign="top">

### For you, every day
- **Payments that make themselves:** rent, utilities and installments, on the right day.
- **Pockets with a purpose:** money that can only be used for what you defined.
- **Savings that wait for you:** unlocked only when you reach your goal.
- **Pay when it arrives:** online purchases paid only on delivery.

</td>
</tr>
</table>

<br />

### Try to break the rule

Grocery money goes through at the supermarket and is declined at any other store.

<img src="docs/rule-en.webp" alt="One payment approved at the supermarket and another declined at an online store" width="100%" />

<br />

<img src="docs/how.png" alt="Sending money with rules" width="100%" />

<br />

## The app

<img src="docs/screens.png" alt="Wiro app screens" width="100%" />

Nine screens tell the whole story, in English and Spanish:

| Family transfers | Personal finance |
| --- | --- |
| **Set the rules** for each part of a transfer | **Home** with balance and pockets |
| **Review and send** with a fraction of the usual fee | **Pockets** that can only be spent on their purpose |
| **Money received**, already split and ready | **Savings goal** that stays locked until it is reached |
| **Rule in action**, when a payment breaks a rule | **Pay on delivery**, released when the product arrives |
| | **Scheduled payments** that run on their own |

## The technology

Wiro is built on **programmable money**: digital money, represented as a token on a distributed ledger, that carries software rules (smart contracts) about **when**, **to whom**, **how much** and **for what** it can be spent. The money and its rules travel together and cannot be separated.

Gartner added programmable money to its *Hype Cycle for Emerging Technologies* in 2025, in the innovation trigger phase, with 5 to 10 years to reach mainstream adoption.

| Layer | Role |
| --- | --- |
| Apps and people | Wiro, families, merchants and AI agents |
| Smart contracts | The rules: when, to whom, how much, what for |
| Token | Stablecoin, tokenized deposit or CBDC |
| Distributed ledger | Shared record of balances and payments |

## Who it is for

- **Families across borders:** migrants who send money home, and the parents, grandparents, children and students who receive it.
- **Everyday people:** anyone with a phone who wants to organize payments and savings, especially young people, freelancers and families.
- **Landlords and merchants:** supermarkets, pharmacies, schools, universities, online stores and utilities that get paid through Wiro and gain loyal customers.

## Business model

| | |
| --- | --- |
| **Transfer fee** | A fee on each international transfer, lower than traditional money transfer companies. |
| **Free and Premium** | Free for personal use. Premium adds more rules, more pockets and unlimited scheduled payments. |
| **Merchant fee** | A small fee paid by partner merchants on each purchase made with Wiro. |
| **Launch funding** | Venture capital and partnerships with banks and digital money issuers in the largest remittance corridors: US to Latin America, Europe to Africa and the Gulf to Asia. |

## A campaign that follows its own rules

If Wiro lets you put instructions on your money, a pledge should follow them too. On the campaign page you choose an amount, see your founding pass, and split the pledge between the pilot, audits and merchants.

<img src="docs/campaign-en.webp" alt="Campaign page: choosing a pledge changes the founding pass and the bar splits the amount" width="100%" />

It is a concept: the page does not collect pledges or payments.

## Roadmap

1. **Pilot:** family transfers with rules between the United States and Colombia.
2. **Personal finance:** pockets, savings goals, scheduled payments and pay on delivery for everyone.
3. **Partner network:** supermarkets, pharmacies, schools and online stores join as merchants.
4. **New corridors:** Europe to Africa and the Gulf to Asia.

## Built with

![Angular](https://img.shields.io/badge/Angular-22-000000?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-000000?style=flat-square&logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-custom-000000?style=flat-square&logo=css&logoColor=white)
![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20ES-000000?style=flat-square)
![Vercel](https://img.shields.io/badge/Vercel-hosted-000000?style=flat-square&logo=vercel&logoColor=white)

A bilingual site with seven pages and interactive app mockups in plain HTML and CSS, with no component library.

- **One source for the app:** the phones on the home page, the ones in "How it works" and the downloadable images all come from the same component, [`phone.html`](src/app/ui/phone.html).
- **The split bar:** [`split-bar.ts`](src/app/ui/split-bar.ts) works with mouse, touch and keyboard (arrows, Home and End), and its parts always add up to the total.
- **The launch video is code:** HTML, Canvas and GSAP, rendered to MP4 with [HyperFrames](https://github.com/heygen-com/hyperframes).
- **Reduced motion:** if it is on in your system, the background and the reveals stay still.

## Author

**Santiago Pinzón Vásquez**: the Wiro idea, this website, the app mockups and the campaign video.

Research in Technology and Engineering, Universidad El Bosque, Bogotá, Colombia, 2026.

## Run it locally

```bash
git clone https://github.com/Chocax/wiro-web.git
cd wiro-web
npm install
npm start          # http://localhost:4200
```

The site switches between English and Spanish from the top bar. Videos, folder link, campaign goal and team names live in [`src/app/config.ts`](src/app/config.ts).

<br />

<div align="center">
<sub>Wiro is an academic prototype. It is not a financial product and does not collect money.</sub>
</div>
