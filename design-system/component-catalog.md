# GoJak Component Catalog

This catalog defines the shared component inventory.

All framework implementations must follow the same component responsibilities and behavior.

## 1. Foundation

| Component | Responsibility |
|---|---|
| Color tokens | Shared color definitions |
| Typography tokens | Shared font definitions |
| Spacing tokens | Shared spacing |
| Radius tokens | Shared corner radius |
| Shadow tokens | Shared elevation |
| Icon system | Consistent iconography |

## 2. Primitive Components

| Component | Responsibility |
|---|---|
| Button | User actions |
| IconButton | Compact icon action |
| Input | Text input |
| Textarea | Multiline input |
| Select | Option selection |
| Checkbox | Multiple or boolean selection |
| Radio | Single selection |
| Switch | Boolean toggle |
| Badge | Status or category |
| Avatar | User representation |
| Divider | Content separation |
| Tooltip | Additional control information |
| Spinner | Loading indicator |

## 3. Composite Components

| Component | Responsibility |
|---|---|
| Card | Group related information |
| StatCard | Display summary metrics |
| SearchBar | Search input |
| FilterPanel | Data filtering |
| DataTable | Structured data |
| Pagination | Page navigation |
| FormField | Label, input, and validation |
| FormSection | Group related fields |
| EmptyState | No-data presentation |
| ErrorState | Error presentation |
| LoadingState | Loading presentation |
| ConfirmDialog | Confirm important actions |
| Notification | Operation feedback |

## 4. Layout Components

| Component | Responsibility |
|---|---|
| AppShell | Overall application layout |
| Sidebar | Desktop primary navigation |
| Topbar | Application top navigation |
| MainContent | Main page container |
| PageHeader | Page title and actions |
| Breadcrumb | Navigation hierarchy |
| BottomNavigation | Mobile portrait navigation |
| ResponsiveNavigation | Mobile landscape navigation |

## 5. Page-Level Composition

| Page | Main Components |
|---|---|
| Dashboard | StatCard, activity, summary |
| Komputer | DataTable, SearchBar, FilterPanel |
| Printer | DataTable, SearchBar, FilterPanel |
| Maintenance | DataTable, Form, filters |
| Pengguna | DataTable, Form |
| Scan History | DataTable, filters |
| Evaluasi | Summary, result, status |
| Pengajuan Tinta | DataTable, summary, calculation |

## 6. Component Rules

- Components must have one clear responsibility.
- Reuse components before creating new ones.
- Avoid duplicated implementations with slightly different styling.
- Keep visual behavior consistent.
- Keep accessibility in mind.
- Use design tokens.
- Document new shared components.

## 7. Component States

Interactive components must define applicable states:

- Default
- Hover
- Focus
- Active
- Disabled
- Loading
- Error
- Success

## 8. Framework Mapping

The same component catalog applies to all frameworks.

Framework-specific names may differ, but component responsibility and output must remain equivalent.

Examples:

- Blade components in Laravel
- React components in React and Next.js
- Vue components in Vue

## 9. Component Changes

When a shared component changes:

1. Update its design specification.
2. Update each framework implementation.
3. Check existing pages using the component.
4. Verify responsive behavior.
5. Run relevant tests.
