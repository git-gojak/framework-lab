
# GoJak UI Guidelines

## 1. Visual Direction

The application uses a clean, professional, functional administrative interface.

The visual direction prioritizes:

- Clarity
- Readability
- Consistency
- Efficient data access
- Minimal decoration
- Predictable interactions

Avoid excessive colors, decorative cards, unnecessary borders, and oversized icons.

## 2. Color

Use semantic colors from `design-tokens.css`.

Primary:
- Main actions
- Active navigation
- Important links

Neutral:
- Main backgrounds
- Cards
- Borders
- Text

Success:
- Successful operations
- Active or healthy states where appropriate

Warning:
- Attention required
- Pending states

Danger:
- Destructive actions
- Errors
- Critical states

Information must not rely on color alone. Include text or an icon where appropriate.

## 3. Typography

Use the shared font family and type scale.

Recommended hierarchy:

- Page title: 2xl
- Section title: lg or xl
- Card title: base or lg
- Body: base
- Secondary text: sm
- Metadata: xs

Do not use many different font sizes on one page.

## 4. Spacing

Use the shared spacing scale.

Maintain consistent spacing between:

- Page sections
- Cards
- Form fields
- Buttons
- Table rows
- Navigation items

Avoid arbitrary spacing values when an existing token is suitable.

## 5. Buttons

Button variants:

- Primary
- Secondary
- Outline
- Ghost
- Danger

Button sizes:

- Small
- Medium
- Large

Rules:

- One clear primary action per major context.
- Destructive actions must be visually distinguishable.
- Disabled buttons must look and behave disabled.
- Loading actions must prevent accidental duplicate submissions.
- Icons must not replace labels when the action is ambiguous.

## 6. Form Controls

All inputs must have consistent:

- Height
- Padding
- Border
- Radius
- Typography
- Focus state
- Disabled state
- Error state

Labels must be visible and descriptive.

Placeholder text is not a substitute for a label.

## 7. Cards

Cards are used to group related information.

Use cards only when grouping improves comprehension.

Avoid unnecessary nested cards and excessive shadows.

## 8. Data Tables

Tables must support:

- Clear column headings
- Consistent row height
- Readable alignment
- Empty state
- Loading state
- Responsive handling
- Pagination when required

Important information should remain visible on mobile.

If a table requires horizontal scrolling, make that behavior intentional and contained within the table area.

## 9. Badges

Badges represent statuses or categories.

Use a consistent semantic color mapping.

Keep badge text short and understandable.

Do not use badges as decoration.

## 10. Modal

Modal must:

- Have a clear title.
- Have a clear close action.
- Keep actions grouped consistently.
- Prevent accidental background interaction.
- Support keyboard navigation.
- Fit within mobile viewport.

## 11. Notifications

Use a consistent notification system for:

- Success
- Error
- Warning
- Information

Notifications should be concise and should not obscure important controls.

## 12. Icons

Use a consistent icon library and stroke style across all frameworks.

Icons must have consistent visual weight and alignment.

Icon-only controls must provide an accessible label or tooltip.

Avoid using different icon libraries in different framework implementations.

## 13. Loading and Empty States

Every data-driven page must define:

- Initial loading state
- Empty state
- Error state
- Loaded state

Do not leave a blank content area when data is unavailable.

## 14. Interaction

Interactive elements must have visible feedback.

Use consistent focus, hover, active, disabled, and loading states.

Avoid interactions that behave differently across frameworks.

## 15. Design Review

Before considering a page complete, compare it against the same page in other framework implementations.

Check:

- Spacing
- Typography
- Colors
- Component dimensions
- Alignment
- Responsive behavior
- Interaction behavior
