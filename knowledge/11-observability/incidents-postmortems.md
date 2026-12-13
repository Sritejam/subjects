# Incidents and blameless postmortems

*Handle an incident with clear roles to restore service fast, then write a blameless record so the lesson is learned once.*

```mermaid
flowchart LR
  D["detect"] --> C["declare, assign roles"] --> M["mitigate"] --> W["postmortem"] --> A["action items"]
```

- **Effective incident management limits disruption and restores service quickly;** Google's system is based on the Incident Command System.<sup>1</sup>
- **Everyone must know their role and not stray into another's;** the incident commander holds the high-level state; a role leader can delegate parts.<sup>1</sup>
- **A postmortem is a written record of an incident:** impact, actions taken, root causes and follow-up actions to prevent recurrence.<sup>2</sup>
- **Without learning, incidents recur;** postmortems are an essential tool.<sup>2</sup>
- **Blameless means focusing on how the system allowed the failure,** not who. ⚠ wording not captured.

**Traps and failure modes**
- **Skipping the postmortem** when the fix was easy. ⚠ our guidance.

**See it, go deeper**
- 📘 [SRE: managing incidents](https://sre.google/sre-book/managing-incidents/) — roles · free · ~20 min
- 📘 [SRE: postmortem culture](https://sre.google/sre-book/postmortem-culture/) — what to write · free · ~20 min

**Think it through** — three engineers all start fixing the same outage in different ways. What does incident command prevent?

**Quiz**

<details><summary>Q1 — What does a postmortem contain?</summary>

Impact, actions, root causes, follow-ups.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Conflicting changes: one commander holds the state and assigns roles.
</details>

**Sources** · checked 2026-12-13
1. Google SRE book — [Managing incidents](https://sre.google/sre-book/managing-incidents/) · official (Google)
2. Google SRE book — [Postmortem culture](https://sre.google/sre-book/postmortem-culture/) · official (Google)

---
← [Troubleshooting with signals](troubleshooting-with-signals.md)
