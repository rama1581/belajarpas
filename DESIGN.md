# BelajarPas design direction

## Design Read

Reading this as: an educational self-reflection quiz for SMA students and university students, using an Editorial Study Notebook visual language. ENERGY 2 / RHYTHM 2 / MOTION 1.

## Visual identity

BelajarPas takes cues from a well-kept study notebook: warm paper surfaces, dark ink, small marginal indices, and a restrained terracotta mark. The repeated question numbers and `BP / 08` result index form the identity motif. They help users locate themselves in the quiz and recognize the result as part of the same product.

## Color roles

- Paper (`#F5F3EB`) is the main canvas and keeps long-form question text comfortable to read.
- Ink (`#282C27`) carries primary text and primary actions.
- Sage (`#E2E8DF`) marks the result area and secondary answer markers.
- Terracotta (`#B64D31`) is the single accent for progress, selected states, and small indices.
- Neutral variants are reserved for supporting copy, borders, and score tracks.

The accent is used sparingly so the active answer and progress remain easy to find. Text and control colors are checked against WCAG AA contrast thresholds.

## Typography

Plus Jakarta Sans is bundled locally through Fontsource. Its rounded, readable forms suit an approachable education product without relying on display lettering or a second decorative typeface. Size, weight, and line length create the hierarchy.

## Composition

- The opening screen pairs the main invitation with a narrow category note. This introduces the three possible outcomes without turning them into repeated feature cards.
- Quiz screens keep one question as the focal point. A large question index, segmented progress, and three answer rows make the task easy to scan.
- The tie-break screen reuses the answer-row language but gives the two tied categories more room for their descriptions. Only the tied categories appear.
- The participant form separates the explanation from the two required fields on wide screens, then stacks naturally on small screens.
- The result screen uses a clear category panel, practical tips, and a compact score breakdown.

## Interaction and motion

MOTION 1 means no entrance, scroll, or decorative animation. Short color and border transitions only confirm hover, selection, and press states. The reduced-motion preference is respected. All actions use native buttons or form controls and remain keyboard accessible.

## Product boundaries

The quiz uses local React state only. It does not call an API, send user data, store answers in browser storage, or use a database. Visual, Auditory, and Kinesthetic are presented as preferences reflected by these answers, not fixed identities or measures of ability.
