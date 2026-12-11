# Shift Ledger: a maintenance shift-handoff demo

“Got it” can mean two different things: I saw the note, or I own the next step. I built this small demo to keep those answers separate. It uses three made-up work orders. It does not connect to a plant, a CMMS or an AI service.

![The fictional shift handoff board](captures/01-board.png)

## Try it

**[Try the ten-case AI handoff benchmark](https://robbie0202.github.io/manufacturing-ai-showcase/ai-handoff-benchmark/).** Compare all ten fictional maintenance notes with the model’s actual answers. One independently scored run: 10/10.

[Try Shift Ledger](https://robbie0202.github.io/manufacturing-ai-showcase/) in your browser. No account, package install or API key is needed.

To run it offline, download the repository, unzip it and open **index.html**.

1. Select **DEMO-101 · Carton sealer**. Record **receipt only**. The receiver has seen the note, but the next step is not accepted. Select **Accept next step** to record that the named role has taken it.
2. Select **DEMO-102 · Label printer**. There is no named owner. You can record receipt; you cannot accept the work on behalf of someone who was never assigned.
3. Select **DEMO-103 · Transfer table**. It has both a named owner and an active hold. Record receipt and look again: **Hold active** stays put. There is no release, restart or closeout control.
4. Select **Build crew brief**. Check each line against the card. **Build AI prompt** prepares the same facts for optional use in a model of your choice. It does not run one. **Download readback log** exports the source records and this session’s timestamped readbacks.

## What this shows

A fixed rule engine keeps the facts separate from the wording. The next crew can see the order ID, observation, named owner (or lack of one), next step and latest readback. If you choose to try an AI rewrite separately, compare it with the source: did it assign ownership, imply release or invent completion?

The log is a simulated readback by a role, not proof of someone’s identity. It stays in the current tab and resets on refresh. Export before refreshing if you want a copy. There is no persistent database, authenticated signature, production safety function or claim about plant results.

## Reproduce the checks

With Node.js 22 or newer:

```sh
node --test rules.test.cjs
node browser-check.cjs
```

The first command checks five rule scenarios, including a rejected attempt to accept held work. The second starts an isolated headless Chrome/Edge/Chromium profile and drives **index.html**: it records the two types of readback, verifies that a missing owner and a hold both block acceptance, checks the brief and prompt, inspects the data prepared for download, and checks layout at 390 px wide. If the browser is not in a standard location, set `BROWSER_EXE` to its executable. Add `--capture` to save the five screenshots in `captures/`.

These tests verify this demo’s behavior, not its use at any facility. The readback events and timestamps in the screenshots came from a simulated session during verification.

[Short script and screen sequence](SHORT.md)

