---
title: From no tests to 96% coverage on a Minecraft plugin
date: 2026-12-14
excerpt: What adding real tests to NovaRelics found: 13 bugs from unit tests, and two more that only showed up on real servers.
tags: java, testing, novarelics
draft: false
---

NovaRelics is an open-source framework for magic items in Minecraft: relics with abilities that fire on
triggers like a kill, a hit or a sneak. It worked, but it had no automated tests at all.

Before adding more features, I wanted to know what was actually broken. This post is about what testing it
properly found.

## Step 1: an audit, then a safety net

I started with an audit: every problem in the plugin written down as a numbered finding (NR-001, NR-002…),
with how serious it was. Then I set up [MockBukkit](https://github.com/MockBukkit/MockBukkit), which fakes a
Minecraft server well enough to run plugin code in plain JUnit tests.

The rule for every fix: **first a test that fails because of the bug, then the fix, then the test passes.**
That way the bug can't quietly come back.

The first round fixed eight findings, including some serious ones:

- **NR-001:** the Double Drops ability could duplicate a block's drop *as the block itself*, so players could
  place it, break it and multiply it forever.
- **NR-004:** Vein Mine and Tree Feller broke blocks directly, skipping land-protection plugins. They now break
  blocks as the player, so protections apply.
- **NR-012:** relic ids are used as file names, so an id like `../../something` could reach files outside the
  plugin folder.

That round ended at 218 tests and 61.7% line coverage.

## Step 2: make coverage a rule

Next I pushed coverage to **96.4% of lines and 85.1% of branches**, and made the build fail if it ever drops
below 90% / 85%. That's 615 tests, run against two Minecraft API versions (1.21 and 26.3).

Writing tests for code nobody had tested found **13 more bugs**. A few examples:

- **NR-041:** flight and glow from a relic weren't removed when the player logged out.
- **NR-042:** the Take Money ability counted as a success even when the economy plugin refused the payment.
- **NR-043:** tab completion leaked arguments of commands the player didn't have permission for.

## Step 3: test the tests

High coverage only proves the code *ran* during a test, not that the test would notice if it were wrong. So I
added mutation testing with [PIT](https://pitest.org/). It makes small changes to the code (flip a `>` to `>=`,
delete a line) and checks that at least one test fails. The overall mutation score is 78% against a 70%
target; the command code reached 92%.

## Step 4: real servers

Mocks aren't real servers. So I built a harness that starts throwaway servers (21 Paper versions from 1.20 to
26.3, plus 4 Spigot versions), loads the plugin with a small test-only helper plugin, and connects a headless
bot client to use it like a player would. All 25 pass, and it runs nightly in CI.

That harness found two bugs no unit test could have, because they came from the real server software, not my
code:

- **NR-053:** on Spigot, the server overwrites the anvil repair cost *after* the event plugins use to set it,
  so the Mending Wool relic could never actually be used in survival. The fix re-applies the cost one tick
  later.
- **NR-052:** one success message passed an old-style coloured name into the newer text formatter, which throws
  an error.

## How I built it

I wrote most of this myself. I used AI tools along the way to answer questions, help with debugging and handle
boilerplate, like setting up the test scaffolding. Every fix followed the same rule as above: a failing test
first, and I checked the result myself.

## What I took from it

- Writing the failing test first is what makes a fix trustworthy.
- Coverage tells you what ran; mutation testing tells you whether your tests would notice a mistake.
- Mock servers catch logic bugs. Only real servers catch "the platform doesn't do what the docs say".

The project, tests and audit notes are on GitHub:
[FadedCloud-LLC/NovaRelics](https://github.com/FadedCloud-LLC/NovaRelics).
