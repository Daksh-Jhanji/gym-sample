# Gym website demos

Five demo websites for gyms, and a home page to choose between them.

| Page | Address |
| --- | --- |
| Home | `/` |
| Glass | `/glass` |
| Classy | `/classy` |
| Bold | `/bold` |
| Minimal | `/minimal` |
| Cinematic | `/cinematic` |

## Run it

You need Node 20.9 or newer and pnpm.

```
pnpm install
pnpm dev
```

Open http://localhost:3000. To run the finished version, use `pnpm build` and then `pnpm start`.

## Make a personal link

Open the home page, type the gym's name and press **Copy link**. Or add the name yourself:

```
https://your-site.vercel.app/?gym=Iron%20House
https://your-site.vercel.app/cinematic?gym=Iron%20House
```

The name can be up to 28 characters: letters, numbers, spaces and `& ' . -`. It shows in the page, the browser tab, the form message and the picture WhatsApp shows with the link.

## Show the "I want this design" button

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to your number with the country code, digits only, for example `91XXXXXXXXXX`. On your computer, put it in a file named `.env.local`. On Vercel, add it under Settings, Environment Variables, then deploy again. Without it the button stays hidden.

## Change the content

- Classes, coaches, prices, timings, questions and exercises: `src/content/gym.ts`
- Design names and the line under each one: `src/lib/designs.ts`
- Headlines and layout of one design: its folder in `src/designs`
- Pictures: `public/images/<design>`

After changing the top of a design, update the home page previews. Google Chrome must be installed.

```
pnpm build
pnpm start
pnpm previews
```

Run the last command in a second terminal.

## Checks

```
pnpm lint
pnpm typecheck
pnpm shots --route=glass --w=390 --n=12
```

The last one saves screenshots of a scroll through the page to `.shots`.
