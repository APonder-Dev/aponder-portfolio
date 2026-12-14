---
title: Making crate rewards crash-safe
date: 2026-12-14
excerpt: How CrateReloaded makes sure an animated crate opening pays out exactly once, even when the player quits or the server crashes.
tags: java, concurrency, cratereloaded
draft: false
---

CrateReloaded opens crates with an animation: a CSGO-style spinner, a roulette, and so on. The prize is picked
when the animation starts but only handed over when it ends. That gap of a few seconds caused the plugin's
oldest open bug reports ([#540](https://github.com/Hazebyte/CrateReloaded/issues/540) and
[#496](https://github.com/Hazebyte/CrateReloaded/issues/496)):

- A player who quit or got kicked mid-animation lost the prize.
- If the plugin reloaded or the server crashed mid-animation, the prize was gone too.
- In some cases a prize could be paid twice.

## Save first, animate second

The fix is to write the prize down *before* anything can go wrong. When an animation starts, the prize is
saved to the player's claim storage as a **pending claim**, the same storage `/crate claim` already uses for
rewards that can't be delivered right away.

From there, exactly one of two things happens:

- **`complete()`**: the animation ended normally. The pending claim is deleted and the reward is delivered as
  before.
- **`abort()`**: the player quit, got kicked, or the plugin is shutting down. If they're still online, they get
  the prize now (or a message pointing to `/crate claim`). If they're offline, the claim stays on disk and
  they're told about it on their next join.

And if the server crashes, neither runs. The pending claim is already on disk, so the prize is still there
after the restart.

## The race

`complete()` and `abort()` can happen at nearly the same moment: the animation finishes on the same tick the
player disconnects. If both ran, the player would get the reward *and* keep the claim.

Each opening is a small `Session` object with one `AtomicBoolean`:

```java
public boolean complete(UUID playerId) {
    Session session = sessions.get(playerId);
    if (session == null || !session.settled.compareAndSet(false, true)) {
        return false; // already settled by abort(): deliver nothing
    }
    sessions.remove(playerId, session);
    run("delete", session.pendingClaim, () -> store.delete(session.pendingClaim));
    return true;
}
```

`abort()` starts with the same check. `compareAndSet(false, true)` only succeeds for whichever call gets there
first, so a session can be settled once and only once, without a lock.

There was one more gap: a pending claim sits in the claim list while the animation is running, so a player
could open `/crate claim` mid-animation and collect it early, then win it again when the animation ends.
`isPending()` blocks redeeming any claim that belongs to a running animation.

## Testing it without a server

`OpeningLedger` doesn't talk to Bukkit directly. Its constructor takes the things it needs as small functions:
where to save claims, how to find an online player, how to deliver items. That made it easy to unit-test the
awkward cases: complete then abort, abort then complete, abort while offline, a storage write that fails.

I also load-tested claim storage on a real Paper 26.3 server: 5,000 claims written in 10 seconds, with no tick
over 51 ms.

## How I built it

I wrote most of this myself. I used AI tools along the way to answer questions, help with debugging and handle
boilerplate, and I reviewed, tested and debugged every change before it shipped.

## What I took from it

- When something can be interrupted, persist the outcome *before* the part that can be interrupted.
- "Exactly once" usually comes down to one atomic decision point. Find it and make it the only door.
- Passing dependencies in made the hard cases testable, and the tests are what let me change this safely.

The full class is on GitHub:
[OpeningLedger.java](https://github.com/APonder-Dev/CrateReloaded/blob/main/bukkit/src/main/java/com/hazebyte/crate/cratereloaded/crate/OpeningLedger.java).
