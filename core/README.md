# Edencell Core

**Version:** 1.0.0  
**Status:** Stable Foundation

---

## What Is Edencell Core?

Edencell Core is the constitutional governance framework that powers every Edencell testbed.

It is not a game.

It is not a railway simulator.

It is not an energy planner.

It is not a cybersecurity tool.

Instead, it defines the universal rules by which a council of perspectives can observe, vote, learn, remember, and evolve.

Different environments can be attached to the Core, but the Core itself remains domain‑agnostic.

---

## Philosophy

Edencell is built around a simple idea:

> Good decisions emerge from multiple perspectives, transparent reasoning, memory, and learning over time.

The Core provides the rules that make this possible.

---

## The Five Councillors

The same councillors exist across every testbed.

| Councillor | Role |
|------------|------|
| 🐚 Solon | Possibilities |
| ✨ Lumen | Exploration |
| 🌿 Vertex | Direction |
| 💎 Prism | Memory |
| 🌊 Ripple | Balance |

These identities never change.

Only their domain-specific interpretation changes.

Example:

### Railway

- Solon → Possible routes
- Lumen → Explore underserved areas
- Vertex → Improve network value
- Prism → Learn from previous projects
- Ripple → Balance competing priorities

### Cybersecurity

- Solon → Available response options
- Lumen → Investigate unusual threats
- Vertex → Fast containment
- Prism → Pattern recognition
- Ripple → Balanced response

---

# Architecture

```txt
Council
    ↓
Voting
    ↓
Outcome Evaluation
    ↓
Reputation
    ↓
Memory
    ↓
Storage
```

The Core provides the framework.

Individual testbeds provide the problem space.

---

# Core Modules

## council.js

Defines the immutable councillor identities.

Responsibilities:

- Create new councils
- Find councillors
- Reset council state
- Maintain councillor definitions

The council module does not vote.

The council module does not learn.

It only defines who participates.

---

## voting.js

Handles voting mechanics.

Responsibilities:

- Tally weighted votes
- Resolve ties
- Determine outcomes
- Handle abstentions

Critical rule:

> Voting determines a winner.
> Voting does not determine success.

The voting engine never decides whether an outcome was good.

That evaluation belongs to the testbed.

---

## reputation.js

Handles influence and learning.

Responsibilities:

- Track performance
- Update influence weights
- Apply reputation strategies

Critical rule:

> Reputation is earned through successful outcomes, not through majority agreement.

A councillor gains influence because its recommendations helped produce good results.

A councillor does not gain influence merely by supporting the winning vote.

---

## memory.js

Records events.

Responsibilities:

- Store observations
- Store decisions
- Store outcomes
- Maintain bounded memory histories

Critical rule:

> Memory records facts.
> Memory does not interpret facts.

Pattern recognition belongs in future intelligence layers.

---

## storage.js

Persists state.

Responsibilities:

- Save council state
- Load council state
- Clear saved state

Storage contains no decision logic.

Storage simply stores and retrieves data.

---

# Design Principles

## Domain Agnostic

The Core should work unchanged across:

- Maze Navigation
- Railway Planning
- Energy Systems
- Cybersecurity
- Healthcare
- Ecology
- City Planning
- Future testbeds

---

## Transparent Decisions

Every decision should be inspectable.

The system should explain:

- Who voted
- Why they voted
- What happened
- How influence changed

---

## Learning Through Outcomes

The council learns from evaluated outcomes.

The council does not learn from popularity.

---

## Bounded Complexity

The Core should remain:

- Lightweight
- Readable
- Modular
- Testable

Complex reasoning belongs in higher layers.

---

# Current Status

## Core v1.0

Completed:

- ✅ Council
- ✅ Voting
- ✅ Reputation
- ✅ Memory
- ✅ Storage

Next:

- 🚆 Railway Testbed
- ⚡ Energy Testbed
- 🛡️ Cybersecurity Testbed
- 🏥 Healthcare Testbed

---

# Long-Term Vision

Edencell Core is intended to become a reusable governance framework.

The same constitutional structure should be capable of operating across many different decision environments while preserving:

- Multiple perspectives
- Transparent reasoning
- Memory
- Reputation
- Adaptation over time

The Core defines how decisions happen.

The testbeds define what decisions are being made.
