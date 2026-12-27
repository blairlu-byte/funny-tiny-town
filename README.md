# Funny Tiny Town

**[Visit the town](https://blairlu-byte.github.io/funny-tiny-town/)**, or [see it on day 213](https://blairlu-byte.github.io/funny-tiny-town/?seed=7&day=213).

This project was written mostly by Claude, Anthropic's AI model.

Nether Wickling is a town of 50 people with jobs, personalities, grudges, relationships and
bad ideas. It runs by itself in your browser. Things that happen cause other things to happen,
and every evening *The Nether Wickling Observer* reports on it with a straight face.

## Running it

You need Node 22.18 or newer.

```
npm install
npm run dev
```

Then open the address it prints. The server listens on localhost only, so other devices on your
network cannot reach it. Nothing is sent anywhere, and no accounts or keys are needed.

## What you can do

- **Watch.** Residents go to work, wander about and get into trouble. Speech bubbles show events as they happen; click one for the full account.
- **Read the paper.** One edition per day, with news, letters, adverts, corrections, the occasional obituary and an unreliable forecast. “Why?” after an advert or a correction shows what it is about. Page back through old editions.
- **Click anyone**, on the map, in the paper, or in the Residents tab, for their life story: what they want, who they resent and why, and everything they have been involved in.
- **Follow a chain of events.** Every event shows how it came to this and what it led to.
- **Change the pace** at the top: pause, speed up, jump to the next paper, or skip a week. "New town" starts again.

Your town is remembered between visits. To visit a specific one, add `?seed=42&day=30` to the address.

## What is in the town so far

<!-- features -->
- Bad ideas (canals, bench subscriptions, turnip currency) that go wrong in stages and annoy a neighbour
- Feuds that begin over something small, escalate, draw in bystanders, and end in court or in peace. Every resident has their own way of getting even
- A court for small wrongs, whose magistrate rules on what people were like at school. Every sentence fits its case, takes weeks to serve, and is often followed too exactly. About half end in peace; the rest end in a cold truce, a worse grudge, or both people being wrong
- Romance: crushes, courtships, jealous rivals, quarrels and weddings, to which the worst possible guest is always invited. Feuds sometimes turn into it, and it often turns back
- Secrets: all fifty residents have one. Somebody finds out, somebody may ask for a favour, and in the end it is printed
- Borrowed ladders, tubas and fondue sets that are lent on from house to house until the owner asks for them back
- Thefts, in which the constable follows the victim's grudges to the wrong person
- Rumours that begin with something true, such as extra milk, and get worse with each telling
- A goose with no fixed address, and a goat that eats important documents, including bylaws
- Clubs that are founded, divide over something small, and end
- Contests on Saturdays, judged by somebody with opinions about the entrants
- Elections, with promises that are kept, and a goose that polls well
- Productions at the Playhouse, with casting disputes, first nights and reviews
- People who walk out of their jobs, and the wholly unsuitable neighbours who cover for them
- Long stories that take over the town for weeks, such as the hole in the square and the return of the number 42 bus. Each happens at most once a year
- Wagers, a price war between brother and sister, and misprints that make the newspaper part of the news
- Arguments carried on through the letters page over several weeks, about a bench, a penny, or a clothes brush. There is one going all year, and each eventually ends and has consequences
- Adverts placed by residents because of something that happened to them. Some are answered in later editions, now and then by exactly the wrong person
- Corrections requested by residents, which often make matters worse. The newspaper never admits more than it has to
- Things that stay on the map after the story has ended, such as a rescue boat on the duck pond and a road sign that says “SANDWICH”
- Long memory: a promise, a debt or a borrowed pen, mentioned once in brief, comes back months later, and old quarrels change how it turns out
- A town council that turns grievances into bylaws, which people then break, resent, repeal, or obey much too carefully. It also has troubles of its own, such as a window, and an agenda item that says only “Derek”
- Obituaries, about once a month, for objects that the paper has reported on, naming everyone who had a hand in it
- A weather forecaster with a grudge that builds for months, and then ends
- Small daily incidents that quietly change who likes whom
<!-- /features -->

## Other commands

- `npm test` runs the tests, including one that fails if headlines start repeating
- `npm run sim -- 100 1 90` simulates 100 days of town number 1 and prints the papers from day 90
- `npm run build` makes a static site in `dist/`, and `npm run preview` serves it at `/funny-tiny-town/`, as on GitHub Pages

Updating `main` runs the tests and publishes the site.
