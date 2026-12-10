
# GoJak Responsive Rules

## 1. Supported Devices

The application must support:

- Desktop
- Laptop
- Mobile portrait
- Mobile landscape

Tablet-specific optimization is not a priority.

## 2. Breakpoint Reference

Use these shared breakpoint values:

| Name | Width |
|---|---:|
| Mobile | 640px and below |
| Tablet reference | 768px |
| Desktop | 1024px and above |
| Wide desktop | 1280px and above |

These are design references. Framework implementations must map them to the closest supported responsive configuration.

## 3. Desktop Layout

- Sidebar is visible.
- Topbar remains consistent.
- Main content uses available space.
- Tables display their important columns.
- Page actions remain accessible.
- Content width must not become difficult to read.

## 4. Laptop Layout

- Keep desktop navigation where practical.
- Reduce unnecessary spacing when needed.
- Prevent sidebar and content from competing for space.
- Keep primary actions visible.

## 5. Mobile Portrait

- Use mobile navigation at the bottom.
- Main content must reserve space for bottom navigation.
- Sidebar must not permanently consume the mobile viewport.
- Forms should use a single-column layout.
- Buttons must have adequate touch areas.
- Tables may use contained horizontal scrolling or an appropriate compact presentation.
- Modal must fit within the available viewport.
- Do not allow fixed controls to cover content.

## 6. Mobile Landscape

- Navigation must remain accessible.
- A collapsible or slide-in sidebar may be used.
- Avoid permanently occupying too much vertical space.
- Main content must remain usable.
- Dialogs must fit within the available height.
- Essential actions must remain reachable.

## 7. Navigation Behavior

Desktop:
- Sidebar is the primary navigation.

Mobile portrait:
- Bottom navigation is used according to the shared navigation design.
- Secondary navigation may use a drawer or menu.

Mobile landscape:
- Use accessible sidebar or drawer navigation.
- Do not remove access to important modules.

## 8. Tables

- Preserve important information.
- Avoid shrinking text to unreadable sizes.
- Use contained horizontal scrolling when necessary.
- Keep row actions accessible.
- Do not allow the entire page to scroll horizontally because of a table.

## 9. Forms

- Prefer a single-column layout on narrow screens.
- Labels must remain visible.
- Input controls must fit the viewport.
- Action buttons must be reachable.
- Validation messages must not cause layout overflow.

## 10. Modal and Dialog

- Modal width must adapt to the viewport.
- Modal height must remain within the viewport.
- Content may scroll inside the modal.
- Primary and secondary actions must remain accessible.
- Close control must remain visible.

## 11. Touch and Accessibility

- Touch targets must be comfortably usable.
- Do not rely on hover interactions alone.
- Focus states must remain visible.
- Text contrast must remain sufficient.
- Important actions must have clear labels.

## 12. Responsive Testing

Every page must be checked at:

- Desktop width
- Laptop width
- Mobile portrait width
- Mobile landscape width

## 13. Completion Criteria

Responsive implementation is complete when:

- Navigation works at all supported sizes.
- No essential content is clipped.
- No unintended page-level horizontal overflow exists.
- Forms and modals remain usable.
- Buttons and controls are reachable.
- The experience is consistent across all four frameworks.
