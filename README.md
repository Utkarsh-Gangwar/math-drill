# Math Practice

Angular 20 app for drilling math facts. Currently includes:

- **Squares** — squares of a user-chosen range (inspired by `sq.py`)
- **Cubes** — cubes of a user-chosen range
- **Fractions** — fraction → percentage instant recall (fixed deck)

Each mode shows the study list first, then quizzes in random order.

## Run

```bash
npm start        # dev server at http://localhost:4200
npm run build    # production bundle
npm test         # unit tests
```

## How it maps to sq.py

| sq.py                                   | Angular                                                       |
| --------------------------------------- | ------------------------------------------------------------- |
| `input("till 31 : ")` → range 11-30/20  | Range inputs plus quick-pick chips on the study screen         |
| `random.shuffle(numbers)`               | Fisher-Yates shuffle in `practice.util.ts`                     |
| `input(str(val) + " : ")`               | One prompt at a time, Enter to submit                          |
| `print("yes")`                          | Green `yes`                                                    |
| red `no : <square>`                     | Red `no : <answer>`                                            |
| `input("do you want to restart : ")`    | Round summary with "Reshuffle and go again" / "Back to the list"|

The summary adds a score and a list of the ones missed, which the terminal version didn't keep.

## Pages

| Route        | Description                               |
| ------------ | ----------------------------------------- |
| `/`          | Home — buttons to navigate to each drill  |
| `/squares`   | Squares drill (exponent 2)                |
| `/cubes`     | Cubes drill (exponent 3)                  |
| `/fractions` | Fraction to percentage recall             |

## Structure

- `src/app/app.ts` / `app.html` — shell: collapsible side nav + `<router-outlet>`
- `src/app/app.routes.ts` — one route per page (all lazy loaded)
- `src/app/layout/nav-items.ts` — side nav entries (also drives the home page)
- `src/app/layout/layout.service.ts` — nav collapsed state, persisted to `localStorage`
- `src/app/layout/sidebar/` — the collapsible side nav component
- `src/app/home/home.ts` — landing page, renders a button per `NAV_ITEMS` entry
- `src/app/practice/practice.ts` — the shared drill engine: study → round → summary
- `src/app/practice/practice.model.ts` — `PracticeConfig`, `PracticeCard`, `Phase`, `Attempt`
- `src/app/practice/practice.util.ts` — `expandRange`, `shuffle`
- `src/app/practice/power-config.ts` — factory for range-based x^n configs
- `src/app/squares/squares.ts` — squares config (exponent 2)
- `src/app/cubes/cubes.ts` — cubes config (exponent 3)
- `src/app/fractions/fractions.ts` — fraction to percentage, fixed deck

## Adding a practice mode

Every mode is a `PracticeConfig` handed to `<app-practice>`. A `PracticeCard` is
`{ term, display, prompt, answer, answerDisplay }`, so any "show a list, then quiz it"
drill fits.

1. `src/app/<mode>/<mode>.ts` — the config plus a component rendering
   `<app-practice [config]="config" />`. Use `powerConfig()` for another power,
   or supply `buildCards()` directly for a fixed deck.
2. A lazy route in `app.routes.ts`.
3. An entry in `NAV_ITEMS` (`layout/nav-items.ts`) with the same `path`.
   The home page and side nav pick it up automatically.
