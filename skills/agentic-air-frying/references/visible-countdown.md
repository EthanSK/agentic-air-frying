# Visible cooking countdown

When an authorised food cook actually starts, also start a visible countdown on the user's computer so they can see how long is left. Choose the best practical method rather than asking them to choose an app. This supplements the existing Start and monitoring workflow; it grants no appliance-control permission.

## Choose and show the timer

Prefer the native macOS Clock timer when available and controllable through the host's supported tools. Apple's [Clock timer guide](https://support.apple.com/guide/clock-mac/set-timers-apdw3d5aebf9/mac) documents named timers, multiple simultaneous timers and pause/resume. This documents the app's capabilities, not a verified automation route on the current computer. Inspect the available controls rather than assuming an AppleScript interface, URL scheme or shortcut exists.

Use the host's applicable app/display and live-input rules before opening or positioning Clock. Leave the active countdown readable on the user's working display, using a compact view if one is actually available; merely launching the app, leaving it hidden behind other windows or creating a notification does not meet the visible-time requirement. Verify the running value and inspect the actual visible window with the host's visual tools. Do not repeatedly steal focus to keep it in front.

If Clock is unavailable or cannot be operated, choose another existing, controllable visible timer. Prefer a countdown because it directly shows time remaining; a stopwatch alone only shows elapsed time. Do not install an app, build a new one or create a recurring automation for this. If no working display is available, report that narrow limitation and give the estimated finish time while continuing the authorised cook and its monitoring. Do not claim a computer timer is running without verifying it.

## Start from the actual cook

- Keep one timer per actual finish deadline. On repeated readbacks or a handoff, reuse and reconcile this cook's existing timer(s) rather than creating duplicates. Keep their identities, drawer mapping and observed timing in the active cook context.
- Start the computer timer promptly after actual cooking is established by the appliance's live state/countdown or a clear current report from the cook. Preparing settings, submitting them, sending a Start press or receiving a controller acknowledgement alone does not establish a start. If the fryer is already cooking when the agent takes over, use its current remaining time rather than restarting the original duration.
- Use the latest observed remaining time and its observation time, allowing for time spent setting up the display. For example, if ten minutes remained when observed and setup takes about 45 seconds, start with about nine minutes fifteen seconds, not a fresh ten minutes. Keep minute-only readbacks and uncertain timing approximate. Use existing monitoring observations; do not add repeated appliance refreshes just to align the computer display to the second.
- With a verified finish-together function such as Sync Finish, show the common remaining time, including any verified Hold/delayed start. A held drawer's shorter programmed cooking duration is not the time until the meal finishes. If drawers finish separately, use clearly identified separate countdowns for their actual deadlines; do not merge them into a misleading meal timer or include an unused drawer.
- If the true start or remaining duration is unresolved, resolve it through the existing bounded Start/readback workflow. Do not start a normal cooking countdown that implies success while Start is unresolved. If an estimate is useful once cooking is confirmed but timing is uncertain, make that uncertainty visible alongside it.

## Keep it aligned with observed changes

Use the cook's existing monitoring and any new user reports to maintain the display. On a verified pause, pause the affected countdown; on resume, reconcile it to the actual remaining time before resuming. For a verified time change, staggered drawer change, cancellation or early stop, update or cancel only this cook's affected timers. Recompute a shared finish if drawer timing changes. A stale or uncertain countdown must be paused or visibly identified as uncertain until reconciled, including after a monitoring gap that makes its timing unreliable.

Changing a computer timer never authorises changing the appliance program. A timer setup failure never justifies resending a program or toggling Start/Pause. Preserve unrelated computer timers and audio settings; avoid timer options that stop media playback. Do not add routine spoken narration or cleanup reminders.

At zero, treat the countdown as an estimate reaching its deadline. Verify actual appliance completion through the existing workflow and apply the food's relevant doneness check; a computer timer proves neither. Stop or dismiss this cook's obsolete timer when actual completion or cancellation is established. Do not automatically restart cooking or extend it because a timer expired.

## Stop an expired Mac Clock alarm

If the Clock countdown has expired and its alarm is still sounding, use **Options → Stop** on the exact Clock notification. An expired timer can be absent from Clock's active list while its notification still needs attention. [Apple Clock timer guide](https://support.apple.com/guide/clock-mac/set-timers-apdw3d5aebf9/mac)

When the popup is out of view, inspect Notification Centre. Its macOS Accessibility tree may expose a group labelled with Clock and the timer name. If the group exposes a named Stop action, invoke that exact action and verify that the group disappears. Leave other timers and notifications alone. If Stop is unavailable, direct the cook to the exact notification.
