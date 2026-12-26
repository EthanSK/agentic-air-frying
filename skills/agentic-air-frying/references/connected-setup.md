# Connected setup

Use the [illustrated public setup guide](https://ethansk.github.io/agentic-air-frying/setup.html) for compatible hardware, VeSync pairing, iPhone Mirroring, retailer apps and the optional foil-tipped Fingerbot experiment. For this setup, [enable Codex Computer Use](https://ethansk.github.io/agentic-air-frying/setup.html#computer-use) to give the agent access to the Mac apps. If another host provides authorised Mac app controls, use its supported route. A skill installation does not itself add device access.

## Find recent orders

1. When the task authorises reading the cook’s order history, use the already configured iPhone Mirroring session and open the cook’s signed-in [Zapp](https://apps.apple.com/gb/app/zapp-24-7-drinks-groceries/id1545579060) or [Zoom by Ocado](https://apps.apple.com/gb/app/zoom-by-ocado-food-delivery/id1447126432) app. If the connection or sign-in is missing, use a supplied receipt or invite the cook to complete the normal sign-in flow themselves. [Apple’s setup guide](https://support.apple.com/en-gb/120421) lists device, account and regional requirements.
2. Read the relevant recent delivered orders for product name, variant, pack size and quantity. Skip payment details, order numbers, addresses and unrelated account screens. Keep lookup read-only. Shopping or changing the account is a separate request.
3. Combine the purchases with any currently supplied meal, leftover or stock notes. Treat the result as an estimate of what remains. A delivered order cannot establish current quantity, freshness, fridge/freezer state or which package is open. Ask only about gaps that affect the plan.
4. Match the product to its packet or manufacturer directions when possible. If an order is inaccessible, say which evidence you used instead and proceed as far as it supports.

## Prepare and verify a COSORI Pro Smart cook

1. Confirm the active appliance and its zones. For the Turbo Tower Pro Smart, the top and bottom drawers can use separate programs. Sync coordinates finish times and Match copies settings. Use the [guide for the exact model](https://ethansk.github.io/agentic-air-frying/setup.html#fryer) to confirm capacity, mode and controls.
2. Once the cook authorises setup and confirms the food is loaded, use the paired VeSync app through an [available control route](#select-the-vesync-control-route). Read the live appliance screen once to distinguish idle, prepared and cooking. If it agrees the appliance is idle, go straight to setting the drawers. Repeat the idle check only if the appliance state changes or a command may have reached it. Check the mode, temperature, time and Sync/Match for each intended drawer before sending. If a picker or app read stalls before Send, follow [recover local setup](#recover-local-setup) immediately. For a single-drawer cook, use the setup's verified supported route to exclude the unused zone before handing panel actions back to the cook. An unset app card or Sync/Match off may not prove exclusion; verify every zone's actual state immediately after Start. If an unused empty zone runs, use a verified individual-zone stop and recheck that the intended zone keeps its program and remaining time. Never substitute global Stop or Start/Pause, or repeat an ambiguous action. Ask for a panel action only when supported controls leave a genuine gap.
3. Submit the confirmed program once, then read back the result. If the submission outcome is unclear, read the live state. If VeSync control has stalled, first follow [the foreground check](#recover-local-setup). Proceed with an accepted matching program. Consider resending only if fresh evidence establishes the first send did not reach the appliance. An idle or Set Up label alone does not establish that. Stop network actions on a rate limit. Keep the staged program if the physical Start step is still pending.
4. The cook presses Start/Pause by hand at the appliance. Read back **Cooking** and the actual countdown for the expected zones when available. If the app stalls during readback, follow [the foreground check](#recover-local-setup) before checking again. A shorter synced program can remain on Hold. Once cooking is confirmed, start [a visible computer countdown](visible-countdown.md) from the actual remaining time. Report prepared, started and finished states separately. The timer does not confirm doneness.
5. The [foil and Blu Tack prototype](https://ethansk.github.io/agentic-air-frying/setup.html#fingerbot) is a fit and touch experiment. Follow COSORI’s manual Start procedure for cooking with this model.

Self-improved — 2026-12-01: a verified single-drawer VeSync cook started only its intended zone without an extra panel-selection step. Replaced the routine panel handoff with supported-route recovery and actual all-zone readback; an unset setup card still does not guarantee exclusion.

### Select the VeSync control route

Start with a short read-only preflight of the exact VeSync app and cooking window. Where independently accessible and authorised, use native macOS Accessibility for the initial read and the first supported picker adjustment. Verify the actual wheel and its current value, confirm the intended action is exposed, then read the value after the adjustment. Use ordinary screen input in the same app for controls the native route cannot verify. Background control is appropriate while it works.

Keep both authorised routes available to the same operator. Use short or interruptible local calls where the host supports them. If a route stalls, returns a stale target or fails to change a picker, follow the foreground check below and try a fresh read through the other route promptly. An outstanding read-only call need not finish before a permitted independent read. If a timed-out call included input, end the old input sequence and establish what settled before any new input. Treat any possibly issued Send or Start as unresolved until live evidence settles it. Preserve an explicit service rate-limit stop across both routes.

### Recover local setup

If VeSync control stalls, bring the existing VeSync app to the foreground if needed. Verify with the operating system that VeSync is frontmost and that you have the intended window before a fresh read or any retry. If the controller lost its connection, reconnect to that window through the supported interface. Verify again if focus changes. Keep recovery brief and respect newer user focus instead of repeatedly taking it back. If you cannot verify foreground safely, report the control blocker.

In the picker, use the visible rows or the app’s exposed accessibility increment or decrement action for the exact wheel. Read its displayed value after a few steps and keep a drawer that already reads correctly. Use only actions the current supported controller exposes.

Before Send, use the fresh read to see what persisted. Resume from the first missing setting while the cook’s authorisation and loaded confirmation still apply. A local picker error before Send does not establish a network rate limit, a prepared program or a Start attempt. If a fresh read still fails, tell the cook where setup stopped, which commands actually went out, and the smallest remaining action. Only one operator controls VeSync and Start. On handoff, stop the outgoing operator’s input and transfer the last verified settings and action results.

If **Send** or **Start/Pause** might already have happened, resolve it from the live state before any repeat. Keep the existing stop on explicit rate limits and the checks for Pending, Cooking and Hold.

Self-improved — 2026-12-26: a batch of picker inputs failed and the following read lost its app binding before any submission. Small steps with readback had worked on the same picker. Recover the local setup while preserving the separate checks for commands that may have reached the appliance.

### Add a drawer after cooking has started

Prefer configuring both drawers before Start and using Sync when their finish times should match. During a cook, add an idle drawer only through a verified zone-specific action. A global Start/Pause press with another drawer cooking can pause the active program.

For an authorised stop and immediate restart, prepare both programs first. Capture the active drawer’s mode, temperature and remaining time immediately before the verified Stop Cooking action. Read back that heating stopped, then apply both programs, carrying over only the active drawer’s remaining time. Start promptly using the setup’s supported route and verify both live countdowns. Keep partly cooked food, especially poultry, in one preparation and finish it promptly with the usual doneness checks. If a prompt restart or reliable state check is unavailable, finish the first drawer and run the second afterward.

[Public grocery examples](https://ethansk.github.io/agentic-air-frying/setup.html#common-orders) are inspiration for choosing a meal. They do not describe the current user's orders or supply a cooking preset.
