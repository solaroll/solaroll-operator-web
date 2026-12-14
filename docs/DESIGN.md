# Solaroll — Design Direction

**Status:** Approved — visual direction, colour palette, typography, visual references and component/layout direction signed off.  
**Approved direction:** Energy-inspired identity combined with financial-dashboard clarity.  
**Pending:** Human sign-off on typography and visual references.

## 1. Product and audience

Solaroll is a pay-as-you-go solar energy platform.

Its interface serves three audiences:

- **Operators:** Monitor meters, credit, tariffs and revenue.
- **Investors:** Understand revenue distribution and claimable earnings.
- **Households:** Understand their electricity credit and top up simply.

The product should feel like a reliable energy utility supported by
professional financial infrastructure.

## 2. Main design objective

Help an operator answer three questions immediately:

1. Which meters are running, low or switched off?
2. Which meters need attention?
3. What credit and revenue are available?

Household payment screens have a separate priority: make the amount,
asset, fee and expected electricity credit unmistakably clear.

## 3. Visual direction

A restrained energy-and-finance identity:

- Natural, warm backgrounds rather than a cold generic dashboard.
- Deep green as the principal brand colour.
- Solar amber for energy-related emphasis.
- Strong typography and clear numerical hierarchy.
- Data presented plainly, without decorative dashboard clutter.
- Calm transaction screens; no distracting animation during payment.

The interface should be distinctive without sacrificing trust or usability.

## 4. Approved colour palette

These colors and their dark-mode values have been approved by the project owner.

| Token | Light mode | Dark mode | Intended use |
|---|---|---|---|
| Canopy | `#173D32` | `#B9E6D1` | Brand emphasis |
| Canvas | `#F5F7F2` | `#101915` | Page background |
| Surface | `#FFFFFF` | `#19241E` | Main content surfaces |
| Ink | `#17231D` | `#F0F4EF` | Primary text |
| Sun | `#D99A24` | `#F2BD55` | Solar and warning emphasis |
| Alert | `#B5473C` | `#E58A80` | Errors and critical states |

Muted text and borders should be derived from the approved palette rather
than introducing arbitrary colours.

All foreground/background combinations must be contrast-tested against
WCAG 2.2 AA before implementation. Status must never be communicated by
colour alone; include readable labels such as On, Low and Off.

## 5. Approved typography

Approved typefaces:

- **Inter:** Primary interface typeface for headings, labels and body copy.
- **IBM Plex Mono:** Meter identifiers, transaction references and
  selected numerical readouts.

Use tabular numerals for monetary values and measurements.

Fonts should be self-hosted through `next/font`. Do not add a font
dependency until the type choices are approved and their availability
and licences have been checked.

## 6. Proposed type scale

| Token | Size | Use |
|---|---:|---|
| Display | 32px | Major page figures |
| Heading 1 | 28px | Page headings |
| Heading 2 | 22px | Main sections |
| Heading 3 | 18px | Components |
| Body | 16px | Main interface copy |
| Small | 14px | Supporting information |
| Micro | 12px | Secondary metadata |

Body text should remain comfortable to read on a 400px-wide screen.

## 7. Spacing and radius tokens

Use a 4px spacing base:

| Token | Value |
|---|---:|
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-6 | 24px |
| space-8 | 32px |
| space-12 | 48px |

Proposed radii:

- Small controls: 6px
- Inputs and standard surfaces: 10px
- Larger panels: 16px

Avoid deeply nested cards. Use spacing, typography and restrained borders
to establish hierarchy.

## 8. Layout and responsive behaviour

Design at 400px first, then expand to desktop.

- Household top-up must work on a narrow phone and a slow connection.
- Operator fleet views should become denser on desktop without hiding
  essential information on mobile.
- Touch targets must be at least 44px.
- Tables should adapt to small screens without losing important values.
- Loading, empty, retry and error states must be designed alongside
  successful states.

## 9. Core interface components

Build a small project-owned component set:

- Buttons and form inputs
- Amount and energy displays
- Meter status indicator
- Meter summary
- Transaction progress and result
- Empty and error states
- Loading skeletons
- Demo data indicator

Application screens should remain calm and functional.

Apache ECharts is the approved charting library for usage charts. Import
only the required chart types, load charts with `next/dynamic`, and provide
an accessible text description.

Do not introduce animation or UI libraries without a documented reason.

## 10. Motion

Motion is optional and subordinate to clarity.

- No animation should delay first paint or payment information.
- UI feedback animations should remain under 400ms.
- Respect `prefers-reduced-motion`.
- Never use decorative effects on transaction-critical screens.

## 11. Copy and accessibility

- Use plain language, especially on household screens.
- Explain the amount, asset, fee and expected credit before payment.
- Buttons describe the action, for example: "Pay 5 USDC".
- Errors explain what happened and what the user can do next.
- Keep all user-facing strings in `messages/en.json`.
- Meet WCAG 2.2 AA contrast requirements.
- Every control must be labelled and keyboard accessible.
- Charts must have text alternatives.
- Support both light and dark modes.

## 12. Visual references

These references are for studying design principles, not copying another
product's identity:

1. [Octopus Energy](https://octopus.energy/) — approachable energy
   communication and a recognisable energy-sector personality.
2. [Stripe](https://stripe.com/) — financial-product clarity, restrained
   hierarchy and trustworthy transaction communication.
3. [Enphase](https://enphase.com/) — solar-energy monitoring context and
   operational data presentation.

The final design should combine useful lessons from these references
while retaining a distinct Solaroll identity.

## 13. Performance constraints

- Self-host fonts with `next/font`.
- Keep route-level code split.
- Dynamically load charts and other heavy components.
- Avoid unnecessary packages and third-party runtime requests.
- Meet the budgets in `docs/standards/07-performance-checklist.md`.
- Capture mobile and desktop screenshots in light and dark mode for
  front-end milestone review.

## 14. Human sign-off

Before implementation, the project owner should approve:

- [x] Overall visual direction
- [x] Colour palette and dark-mode values
- [x] Typeface choices
- [x] Visual references
- [x] Component and layout direction

This document records a proposal. It does not authorise implementation
of unapproved brand decisions.
