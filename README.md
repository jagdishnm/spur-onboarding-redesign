# Spur onboarding redesign

A working frontend for the redesign of Spur's first-time setup, from training the AI agent to connecting WhatsApp. It's built to look like Spur's existing onboarding.

**Design (Figma):** https://www.figma.com/design/UIWmOlcBUa9hRyspqb3VzD

## What changed

| # | Today | Redesign |
|---|---|---|
| 1 | Says "Learned from your sources" with 0 posts | Shows "0 posts found" and asks 3 quick questions |
| 2 | Generic test questions | Live test chat answers from the brand's own answers |
| 3 | Two different trial messages | One message: trial starts today |
| 4 | Number choice uses API / Twilio / 360dialog jargon | One plain question: "Is this number on WhatsApp right now?" |
| 5 | Deciding rule hidden in footnotes | Each answer explains itself; best one marked Recommended |
| 6 | Homework in Meta's business settings | 3 short tips beside Meta's window |
| 7 | Brand ticks "Everything checks out" | Meta checks access; Spur explains any error |
| 8 | Button locked behind 4 steps | 2 pre-filled steps; button works right away |
| 9 | Closing Meta's window starts over | Resume from the same step |
| 10 | Support opens WhatsApp | Help chat inside Spur, with context |
| 11 | 3 different help options | One "Chat with us" |

## Redesigned screens

Images are in [`screens/`](screens). The editable source is the Tempo canvas in [`tempo/designs/canvases/spur-onboarding-redesign`](tempo/designs/canvases/spur-onboarding-redesign).

![Overview](screens/00-overview.png)
![01 Training the agent](screens/01-before-after.png)
![02 Choosing how to connect](screens/02-before-after.png)
![03 Getting ready for Meta](screens/03-before-after.png)
![04 When Meta's window closes](screens/04-before-after.png)

## Try it

- Edit the 3 answers on the first screen, then ask the test chat a question.
- On "Almost there", click **Continue with Facebook**, then close the Meta window (×) to see the resume state.
- The black bar at the bottom jumps straight to any screen.

Meta's window is simulated. Everything else is front-end only, with mock data.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` outputs a static site to `dist/`.
