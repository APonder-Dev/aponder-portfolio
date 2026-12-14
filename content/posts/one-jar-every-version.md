---
title: One jar for Minecraft 1.8.8 to 26.x
date: 2026-12-14
excerpt: How CrateReloaded went from three version-specific builds to a single Java 8 jar that runs on eleven years of Minecraft servers.
tags: java, compatibility, cratereloaded
draft: false
---

Minecraft servers don't all update. Plenty still run 1.8.8 from 2015, others run the newest 26.x release, and
everything in between. A plugin that only supports the latest version leaves a lot of those servers behind.

When I released CrateReloaded 2.4.0, it shipped as **three jars**: one for 1.20 (Java 17), one for 1.21
(Java 21) and one for 26.x (Java 25). Server owners had to pick the right one, and every fix had to be built and
tested three times. For 2.4.1 I replaced all of them with **one jar that runs on Paper, Spigot and Folia from
1.8.8 to 26.x**.

## Step 1: compile for the oldest Java

A jar compiled for Java 25 won't even load on a Java 8 server. So the universal jar targets **Java 8**, the
oldest Java any of these servers use. It runs on whatever newer Java a server has too.

## Step 2: find every API that changed

The harder part is the server API itself. Code that compiles fine can still crash at runtime on a version
where a method moved, was renamed, or didn't exist yet. Some of what changed across those versions:

- `InventoryView` and `Sound` changed from **classes to interfaces**.
- Chat components, potions (before 1.9), the unbreakable flag and skull textures all work differently on older
  versions.
- Enchantment and potion-effect names changed over time.
- 1.8 has no particle API at all.

## The trickiest one: class vs interface

`InventoryView` is a class up to Minecraft 1.20.6 and an interface from 1.21. Java calls methods on classes
and interfaces with different bytecode instructions, so a jar compiled against one crashes on the other with an
`IncompatibleClassChangeError`, even though the method name is identical.

The fix is to look the method up once at startup and call it through a `MethodHandle`, which works either way:

```java
private static final MethodHandle GET_TOP_INVENTORY;

static {
    try {
        GET_TOP_INVENTORY = MethodHandles.publicLookup()
                .findVirtual(InventoryView.class, "getTopInventory", MethodType.methodType(Inventory.class));
    } catch (ReflectiveOperationException e) {
        throw new ExceptionInInitializerError(e);
    }
}
```

The rest of the plugin just calls `InventoryViews.getTopInventory(view)` and never has to care which version
it's on.

For names and skulls, I bundled [XSeries](https://github.com/CryptoMorin/XSeries), a library that maps
Minecraft names across versions. On 1.8, particle effects are skipped and sounds still play.

## Step 3: let CI check every version

I can't manually test eleven years of versions for every change. So CI does it on each commit:

- builds the universal jar and checks it **loads on Java 8**,
- runs the unit tests against the 1.21.11 and 26.3 APIs,
- **scans every server-API call in the jar** against the Spigot and Paper APIs from 1.8.8 to 26.3, so a call to
  a method that doesn't exist on some version fails the build instead of a player's server.

On top of that, I started the jar on real Paper and Spigot servers on 1.8.8, 1.12.2, 1.16.5, 1.20.4, 1.21.11 and
26.3, and on Folia, to check it loads crates, binds crate blocks, runs commands and reloads cleanly.

## How I built it

I wrote most of this myself. I used AI tools along the way to answer questions, help with debugging and handle
boilerplate, like tracking down which API changed in which Minecraft version. The design, the testing and the
real-server checks were mine.

## What I took from it

- "It compiles" says nothing about a version you didn't compile against. Check the API surface automatically.
- When two versions disagree about *how* to call something, call it indirectly in one small place, not
  everywhere.
- One build to maintain beat three. Every fix now ships to every server at once.

The project is on GitHub: [APonder-Dev/CrateReloaded](https://github.com/APonder-Dev/CrateReloaded).
