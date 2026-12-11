# Core Screen Wireframes — Design Slice 1

**Status:** Low-fidelity structural wireframes for product-owner review  
**Related design baseline:** [UI/UX Design Specification](UI_UX_DESIGN.md)  
**Scope:** Owner/Admin desktop workspace and the first connected property, tenant and lease journeys, with responsive/mobile adaptations.  
**Not included:** production UI code, final brand colors, clickable prototype, API/database changes or authorization changes.

These wireframes define hierarchy, content placement, actions and states. They are intentionally low fidelity: the approved brand palette, typography family and final component library remain open.

## 1. Design conventions used in this slice

- Desktop examples assume a 1440 px viewport with a 240 px expanded sidebar, 64 px top bar and a fluid content area capped near 1200 px.
- Main page content uses a 24 px outer gutter and 24 px vertical section spacing.
- One primary action per screen; secondary actions are visually quieter.
- Tables are used for dense management work. Mobile converts them into readable stacked records or a reduced-column list, not a squeezed desktop table.
- Status is shown as text plus a semantic visual marker; color is never the only signal.
- Amounts are displayed with currency and clear labels such as Due, Paid and Outstanding.
- Each wireframe includes loading, empty, error and permission-aware behavior where relevant.

## 2. Shared Owner/Admin desktop shell

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ BRAND   [Organization ▾]                         Search…       Help  🔔  EN ▾  Account ▾   │
├──────────────────────┬──────────────────────────────────────────────────────────────────────┤
│ Overview             │ Breadcrumbs (when applicable)                                         │
│ Properties           │ Page title                                      [Primary action]     │
│ Tenants              │ Short explanatory sentence                                           │
│ Leases               │                                                                      │
│ Rent & Deposits      │ Main workspace                                                       │
│ Operations           │                                                                      │
│ Enquiries & Listings │                                                                      │
│ Tasks & Calendar     │                                                                      │
│ Messages             │                                                                      │
│ Reports              │                                                                      │
│ Members & Roles      │                                                                      │
│ Settings             │                                                                      │
│ Help & Support       │                                                                      │
│                      │                                                                      │
│ [Collapse sidebar]   │                                                                      │
└──────────────────────┴──────────────────────────────────────────────────────────────────────┘
```

**Behavior**
- The organization switcher displays organization name/type and current role; switching requires confirmation only if there is unsaved work.
- Sidebar items are filtered by permissions, but backend authorization remains authoritative.
- Search results are scoped to the active organization and the user's access.
- Notifications, language and account menus remain in the top bar.
- Page content owns the primary vertical scroll. Avoid a second nested scroll region in the main workspace.
- On narrower desktop/tablet, sidebar collapses to an accessible rail; the user can expand it.

## 3. Owner/Admin portfolio dashboard

### 3.1 Desktop wireframe

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ Overview                                                                 [ + Add property ]  │
│ Good morning, {first name}. Here is your portfolio at a glance.                             │
│ [Date range ▾] [Property ▾] [Manager ▾]                                      [Export ▾]      │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ [Properties]     [Total units]      [Occupancy]       [Vacant units]                         │
│      12                86              91%                 8                                │
│                                                                                             │
│ [Rent outstanding] [Leases expiring] [Open maintenance] [Tasks overdue]                      │
│    ₹ 1,24,000             5                 7                3                               │
├───────────────────────────────────────────────┬─────────────────────────────────────────────┤
│ Rent collection                               │ Occupancy / vacancy                          │
│ [Period trend / chart]                        │ [Occupied vs available summary]              │
│ [View rent report]                            │ [View units]                                 │
├───────────────────────────────────────────────┴─────────────────────────────────────────────┤
│ Needs attention                                                     [View all activity]      │
│ Type            Record / property            Due / age       Owner             Action         │
│ Rent overdue    Unit A-204                   6 days          Manager 1         View ledger    │
│ Lease expiry    Tenant / Unit B-12           30 days         Manager 2         Review lease   │
│ Maintenance     Water leak / Unit C-01       2 hours         Unassigned        Assign         │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Recent activity                                                                            │
│ Actor · action · record · timestamp                                                       │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Content and interaction rules
- Metric cards show a definition tooltip or accessible description. Selecting a card opens the corresponding filtered list.
- Date/property/manager filters apply consistently to the metrics and charts; show active filters and provide Clear all.
- Do not present a percentage without its denominator (e.g. 78 of 86 units occupied).
- Needs attention is prioritized by urgency and due date, with a clear responsible person or Unassigned label.
- Recent activity is distinct from the security audit log.
- If the organization has no properties, replace metrics/charts with an onboarding empty state: Add your first property, with a short explanation and secondary Import properties action.
- If data is unavailable, retain the dashboard structure and show a recoverable section-level error rather than misleading zero values.

### 3.3 Mobile adaptation

```text
┌───────────────────────────────┐
│ ☰  Organization ▾       🔔    │
│ Overview                      │
│ [Period ▾] [Property ▾]       │
├───────────────────────────────┤
│ Properties       12            │
│ Units            86            │
│ Occupancy        91%           │
│ Vacant            8            │
│ Rent outstanding               │
│ ₹ 1,24,000                     │
├───────────────────────────────┤
│ Needs attention                │
│ Rent overdue · Unit A-204      │
│ 6 days · Manager 1       View  │
│ ───────────────────────────── │
│ Lease expiry · Unit B-12       │
│ 30 days · Manager 2      View  │
│ ───────────────────────────── │
│ Maintenance · Unit C-01        │
│ 2 hours · Unassigned    Assign│
├───────────────────────────────┤
│ Recent activity          View  │
├───────────────────────────────┤
│ Home Properties Tasks Messages│
│ Account                       │
└───────────────────────────────┘
```

Mobile prioritizes action queues and summary figures. Charts may become compact summaries with a View report link. The primary add action can be a clearly labelled button near the page heading or a role-appropriate action menu.

## 4. Property list and property detail

### 4.1 Property list — desktop

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ Properties                                                        [ + Add property ]        │
│ Manage owned and managed properties.                                                       │
│ [Search properties…] [Type ▾] [Status ▾] [Manager ▾] [Locality ▾]       [Import ▾] [Export] │
│ Active filters: [Residential ×] [Clear all]                                                  │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Property                 Type        Units  Occupancy   Manager       Status       Actions   │
│ Lakeview Apartments     Residential  24     21 / 24     Anil          Active       Open ⋯    │
│ Green Plaza             Commercial   12     10 / 12     Meera         Active       Open ⋯    │
│ Independent House       Residential   1      0 / 1      Unassigned    Setup        Open ⋯    │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Showing 1–10 of 42                                      [Previous] 1 2 3 [Next]              │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Row behavior**
- Selecting the property name opens the property detail page.
- The row action menu contains only permitted actions; destructive actions require a confirmation step and explain consequences.
- Occupancy shows numerator/denominator and links to the unit list filtered by occupancy.
- Ownership/management type is visible in property detail, not overloaded into the main list.
- Filters are reflected in the URL/state so a user can return to the same list context safely.

### 4.2 Property detail — desktop

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ Properties / Lakeview Apartments                                      [Edit] [More actions ▾]│
│ Residential · Hyderabad · Active                                                           │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Overview | Buildings & Units | Tenants | Operations | Documents | Activity                  │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ [Units 24] [Occupied 21] [Vacant 2] [Maintenance 1] [Expected monthly rent ₹ …]              │
├───────────────────────────────────────────────┬─────────────────────────────────────────────┤
│ Property information                           │ Ownership & management                      │
│ Address / locality                             │ Arrangement: Managed on behalf of owner     │
│ Property type / amenities                      │ Actual owner: Restricted summary            │
│ Contact / notes                                │ Management period: dates                    │
│ [View full details]                            │ Services: Rent + maintenance                 │
├───────────────────────────────────────────────┴─────────────────────────────────────────────┤
│ Buildings & units                                                        [ + Add unit ]       │
│ Unit      Building     Type       Status       Current tenant     Rent       Open            │
│ A-101     Block A      2 BHK       Occupied     Tenant A           ₹ …        View            │
│ A-102     Block A      2 BHK       Available    —                  ₹ …        View            │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Key rules**
- Tabs retain the property context and show counts where useful.
- Ownership and management are separate concepts. Show actual owner details only to authorized roles.
- A property may contain buildings and units, or units directly when no building record is needed.
- The unit list supports status/type filters and pagination.
- Property documents are permission-gated and never exposed to tenants by default.

### 4.3 Unit detail — desktop

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ Lakeview Apartments / Block A / A-101                                  [Edit] [More ▾]       │
│ Unit A-101 · 2 BHK · Occupied                                                              │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Overview | Lease & tenants | Inspections | Inventory | Utilities | Maintenance | History     │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Current status: Occupied       Current lease: Active       Next rent due: {date}             │
│ Current tenant(s): Tenant A + Tenant B                    [Open lease]                       │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Unit details                                    │ Current tenancy                            │
│ Floor area / bedrooms / bathrooms               │ Lease dates / rent arrangement             │
│ Furnished status / amenities                    │ Shared or split rent                       │
│ Meter references                                │ Deposit status                              │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Recent inspections                              │ Open maintenance                            │
│ Last inspection · date · result                 │ Request · priority · status                 │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

A unit cannot be assigned a second overlapping active lease unless the new lease is a valid joint-tenancy arrangement under the same lease. When a unit is Under Maintenance or Unavailable, the UI explains the reason and effective period where known.

## 5. Tenant directory, profile and invitation

### 5.1 Tenant directory — desktop

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ Tenants                                                              [ + Add tenant ]        │
│ Manage tenant profiles and invitations.                                                      │
│ [Search name / email / mobile] [Property ▾] [Lease status ▾] [Verification ▾] [Invite ▾]     │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Tenant          Property / Unit       Lease status     Verification     Invitation   Action  │
│ Tenant A        Lakeview / A-101      Active           Verified         Accepted     Open    │
│ Tenant B        Lakeview / A-101      Active           In review        Accepted     Open    │
│ Tenant C        Green Plaza / S-04    Pending          Pending          Sent         Open    │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

- The directory displays only fields permitted for the current role.
- Verification and invitation status are separate; accepting an invitation does not mean verification is complete.
- Bulk invite is available to authorized roles and includes a preview of recipients and property/unit associations before sending.
- Do not display identity document numbers in the directory.

### 5.2 Tenant profile — desktop

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ Tenants / Tenant A                                           [Message] [More actions ▾]       │
│ tenant-a@example.test · Active tenant                                                     │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Overview | Leases | Documents | Maintenance | Communications | Activity                       │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Verification: Verified       Current tenancy: Lakeview / A-101       [Open lease]             │
├───────────────────────────────────────────────┬─────────────────────────────────────────────┤
│ Contact information                            │ Tenant relationship                          │
│ Name / preferred contact                       │ Legal tenant / guarantor / occupant          │
│ Email / mobile (masked if role requires)       │ Primary contact indicator                    │
│ Emergency contact (restricted)                 │ Linked joint tenants                          │
├───────────────────────────────────────────────┴─────────────────────────────────────────────┤
│ Recent rent and deposit summary (D05: permission-gated amounts)                              │
│ Lease / current balance / next due / deposit status                                           │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Verification and documents (authorized roles only)                                           │
│ Status · submitted date · reviewer · secure document actions                                 │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

Tenant profile must separate legal tenants, guarantors and other occupants. Sensitive identity/address documents are only available to explicitly authorized roles and should be accessed through secure document actions, not inline previews by default.

### 5.3 Invite tenant — guided form

**Step 1 — Contact**
- Name (required), email and/or mobile (at least one invitation channel), preferred language.
- Existing account match is handled without exposing private account details.
- Invitation channel: email, SMS or both where configured.

**Step 2 — Tenancy relationship**
- Select property and unit.
- Relationship: legal tenant, guarantor or occupant.
- If legal tenant, associate with an existing lease or mark as onboarding/pending lease.
- Primary contact selection where relevant.
- For joint tenancy, show existing lease parties and explain whether the rent arrangement is shared or split.

**Step 3 — Review and send**
- Recipient/channel, property/unit, relationship, expiry and message preview.
- Confirm send. Show sent/failed status and safe retry.
- Provide resend/revoke actions for pending invitations.

Do not create a lease merely by sending a tenant invitation. Invitation acceptance and lease association remain separately auditable steps.

## 6. Lease list, create lease and lease detail

### 6.1 Lease list — desktop

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ Leases                                                                 [ + Create lease ]     │
│ Review active, upcoming, draft and ended tenancies.                                          │
│ [Search tenant / unit] [Property ▾] [Status ▾] [Expiry ▾] [Manager ▾]                         │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Lease / unit       Tenant(s)          Term                 Rent             Status    Action │
│ L-2026-001         A + B · A-101       01 Jan–31 Dec 2026   ₹ 24,000 / month Active    Open   │
│ L-2026-002         C · S-04            01 Feb–31 Jan 2027   ₹ 18,000 / month Draft     Open   │
│ L-2025-019         D · H-02            Ended 31 Oct 2026    ₹ 15,000 / month Ended     Open   │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

The list clearly distinguishes Draft, Upcoming, Active, Expired, Terminated and Closed states. A lease's displayed rent interval is explicit (per month/week/etc.), and date display follows the organization's locale/timezone.

### 6.2 Create lease — stepper

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ Create lease                                                                    Save draft   │
│ 1 Property & unit  →  2 Parties  →  3 Terms  →  4 Rent & deposit  →  5 Documents & review    │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ STEP 1 — PROPERTY & UNIT                                                                     │
│ Property [Select property ▾]                                                                │
│ Building [Select building ▾]     Unit [Select available unit ▾]                              │
│ Availability: Available · Last checked just now                                              │
│                                                                                             │
│ STEP 2 — PARTIES (shown after step 1)                                                        │
│ [ + Add tenant ]  Primary contact [Select ▾]                                                 │
│ Tenant list: Name · relationship · contact status · remove                                  │
│ [Add guarantor] [Add occupant]                                                               │
│                                                                                             │
│ STEP 3 — TERMS                                                                              │
│ Lease type [Fixed term ▾]  Start date [date]  End date [date]                                │
│ Rent arrangement [Shared ▾]  Currency [INR ▾]                                                │
│                                                                                             │
│ STEP 4 — RENT & DEPOSIT                                                                     │
│ Rent amount [₹ …]  Frequency [Monthly ▾]  Due day [1 ▾]                                       │
│ Grace period [ … days]  Late fee rule [Configure]                                             │
│ Deposit amount [₹ …]  Collection plan [Full / installments]                                 │
│                                                                                             │
│ STEP 5 — DOCUMENTS & REVIEW                                                                 │
│ Template [Select ▾]  Upload existing document [Choose file]                                 │
│ Preview generated draft · review parties, dates, amounts and schedule                        │
│                                                                                             │
│ [Back]                                                       [Save draft] [Create lease]    │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Validation and safeguards**
- Availability is checked again before final creation; if it changed, retain entered data and explain the conflict.
- Fixed-term dates require a valid start/end sequence. Month-to-month/open-ended leases do not require an artificial end date.
- Shared and split rent require different allocation setup and clear explanatory copy.
- Joint legal tenants must be distinguished from guarantors and occupants.
- Rent schedule preview displays generated due dates and amounts before confirmation.
- Deposit is separate from rent. Show amount, collection plan and outstanding deposit balance.
- Save draft is always available after the first valid step. No digital approval/signature step is shown in MVP.
- Creating a lease must not silently mark a tenant invitation as accepted or verification as complete.

### 6.3 Lease detail — desktop

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ Leases / L-2026-001                                         [Record payment] [More actions ▾] │
│ Lakeview Apartments · Unit A-101 · Active                                                   │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Overview | Parties | Rent ledger | Deposit | Documents | Lifecycle | History                  │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ ₹ 24,000 / month      Next due: 01 Dec 2026      Outstanding: ₹ 8,000      Deposit: ₹ 48,000 │
│ Shared rent · 2 legal tenants · Fixed term                                                   │
├───────────────────────────────────────────────┬─────────────────────────────────────────────┤
│ Lease terms                                     │ Parties                                     │
│ Start / end date                                │ Tenant A · Primary contact                  │
│ Rent frequency / due day                        │ Tenant B                                    │
│ Grace period / late fee                         │ Guarantor / occupants (if any)               │
│ [View full terms]                               │ [Manage parties]                             │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Upcoming rent schedule                                                                    │
│ Due date       Amount        Paid        Outstanding       Status                             │
│ 01 Dec 2026    ₹ 24,000      ₹ 16,000   ₹ 8,000           Partially paid                      │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Recent activity / lease history                                                           │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

The lease detail page uses tabs, but the key status and next financial action remain visible above them. The Record payment action is available only to authorized roles and opens the allocation review flow below.

## 7. Rent ledger and record-payment flow

### 7.1 Rent ledger

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ L-2026-001 / Rent ledger                                           [Record payment]          │
│ Shared rent · INR · Unit A-101                                                              │
│ [Period ▾] [Status ▾] [Tenant allocation ▾] [Export ▾]                                       │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Total due ₹ 72,000     Paid ₹ 64,000     Outstanding ₹ 8,000     Overdue ₹ 0                │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Due date       Rent period     Due       Paid      Balance     Status        Details         │
│ 01 Dec 2026    Dec 2026         24,000    16,000     8,000      Partially paid View           │
│ 01 Nov 2026    Nov 2026         24,000    24,000         0      Paid          View           │
│ 01 Oct 2026    Oct 2026         24,000    24,000         0      Paid          View           │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

For shared rent, the lease balance is the source of truth. Tenant payment attribution is shown separately from legal responsibility, and the payer's name is visible to all lease parties on shared transactions. Do not expose private payment references or unrelated personal details. For split rent, display each tenant's own installment/responsibility with its own due, paid and outstanding values, alongside aggregate lease-level total due, paid and outstanding; identify the payer only on the signed-in tenant's own visible transactions. Do not expose another tenant's individual allocation or payment transactions in the tenant portal. Management-side filters and exports continue to respect the user's data permissions.

### 7.2 Record payment — review-before-save

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ Record a payment                                                                    [Close]  │
│ This records a payment received outside the app. It does not collect money.                  │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Amount received [₹ 16,000]       Date received [date]                                        │
│ Method [Bank transfer ▾]         Reference [optional]                                        │
│ Paid by [Tenant A ▾]             Notes [optional]                                             │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ ALLOCATION — Shared rent                                                                     │
│ Apply to [Dec 2026 rent ▾]                                                                  │
│ Amount to allocate [₹ 16,000]                                                               │
│ Remaining due after this payment: ₹ 8,000                                                    │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Review                                                                                      │
│ Received ₹ 16,000 · allocated ₹ 16,000 · unapplied ₹ 0                                      │
│ Lease L-2026-001 · Unit A-101 · Payer Tenant A                                               │
│                                                                                             │
│ [Cancel]                                                        [Confirm and record payment] │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Rules**
- The review step explicitly displays received, allocated and unapplied amounts.
- Do not allow allocation greater than the available unapplied amount or the applicable due without an explicit supported overpayment workflow.
- Partial payment updates the balance; it does not mark the rent installment Paid prematurely.
- Corrections are traceable adjustments/reversals, not silent edits to historical transactions.
- Deposit collection/refund/deduction is handled in the separate Deposit area.
- Property Manager rent/deposit amounts are shown according to organization-configured financial visibility; full amounts require explicit sensitive-financial permission and assigned-property scope.

## 8. Tenant portal — responsive starting point

### 8.1 Tenant home — mobile

```text
┌───────────────────────────────┐
│ Rental App              🔔    │
│ Hello, Tenant A                │
│ Lakeview · Unit A-101          │
├───────────────────────────────┤
│ SHARED LEASE BALANCE           │
│ ₹ 8,000 outstanding            │
│ Due 01 Dec 2026                │
│ [View rent details]            │
├───────────────────────────────┤
│ MY LEASE                       │
│ Active · Ends 31 Dec 2026      │
│ Shared rent                    │
│ [View lease]                   │
├───────────────────────────────┤
│ MAINTENANCE                    │
│ 1 request in progress          │
│ [View requests] [New request]  │
├───────────────────────────────┤
│ RECENT UPDATES                 │
│ Inspection scheduled · date    │
│ Announcement · date            │
├───────────────────────────────┤
│ Home  My tenancy  Requests     │
│ Messages  Account              │
└───────────────────────────────┘
```

The tenant home shows only the signed-in tenant's authorized records. The Maintenance card and Requests destination list only requests submitted by this tenant and updates explicitly marked tenant-visible (D14); internal notes, staff/vendor discussions, assignment details and costs are not shown. A joint tenant cannot browse another tenant's requests by default. For a joint shared-rent lease, show the full lease-level total due, total paid and outstanding balance to every tenant party, clearly labelled as shared; this is not an individual contribution. For a split-rent lease, show the signed-in tenant's own responsibility, payments and outstanding balance plus aggregate lease-level total due, paid and outstanding; show payer identity on the signed-in tenant's own transactions, but do not show other tenants' individual transactions or payment details. For shared-rent history, show the payer's name on each visible shared transaction while keeping private payment references hidden. Do not expose another tenant's private contact, profile or verification data.

### 8.2 Tenant lease view — mobile

```text
┌───────────────────────────────┐
│ ‹ My tenancy                   │
│ Lakeview · Unit A-101          │
│ [Overview] [Rent] [Documents]  │
├───────────────────────────────┤
│ Lease status: Active           │
│ 01 Jan 2026 — 31 Dec 2026      │
│ Rent: ₹ 24,000 / month         │
│ Arrangement: Shared            │
├───────────────────────────────┤
│ Lease parties                  │
│ Tenant A · Primary contact     │
│ You                             │
├───────────────────────────────┤
│ SHARED LEASE RENT SUMMARY      │
│ Total due / paid / outstanding │
│ Shared payment history         │
│ [View rent history]            │
├───────────────────────────────┤
│ Lease/draft · Your receipts/statements · Shared documents │
│ Lease draft · Download         │
└───────────────────────────────┘
```

MVP displays the tenant's lease/draft, receipts and statements relevant to that tenant, and documents explicitly shared with all lease parties. Identity and verification documents uploaded by another tenant remain private to that tenant and authorized reviewers. Clearly label shared documents and do not expose internal organization files. Draft agreements may be reviewed/downloaded as permitted; digital approval/signing remains post-MVP.

## 9. Critical states and edge cases

| Screen / workflow | Required states and behavior |
|---|---|
| Dashboard | Loading; no properties; no data for selected filters; partial widget failure; permission-limited metrics |
| Property list | No properties; no filter results; import in progress; failed import with error report |
| Property/unit detail | Inactive property; unit unavailable; missing building; restricted owner details; stale availability |
| Tenant directory | No tenants; invitation pending/expired/failed; verification pending/rejected; duplicate contact review |
| Tenant profile | Restricted document access; tenant deactivated; multiple current/past leases; joint parties |
| Lease create | Unit no longer available; overlapping lease; invalid dates; missing party; shared/split rent validation; unsaved draft |
| Lease detail | Draft/upcoming/active/expired/terminated; renewal; move-out in progress; no rent schedule |
| Rent ledger | No schedule; partial payment; unapplied amount; overdue; adjustment/reversal; export permission denied |
| Tenant portal | No active lease; multiple lease history; shared-rent visibility; no documents shared; offline/read-only data |

## 10. Core journey map and navigation transitions

```mermaid
flowchart TD
  A[Sign in] --> B[Select organization]
  B --> C[Owner/Admin dashboard]
  C --> D[Properties list]
  D --> E[Property detail]
  E --> F[Unit detail]
  F --> G[Create lease]
  C --> H[Tenants list]
  H --> I[Invite tenant]
  I --> J[Invitation accepted]
  J --> K[Tenant portal]
  G --> L[Lease detail]
  L --> M[Rent ledger]
  M --> N[Record payment]
  N --> O[Updated balance and activity]
  K --> P[View lease and rent]
```

- A user may start tenant invitation from the Tenant directory or from a selected unit/lease workflow; the resulting invitation record is the same.
- A tenant invitation is not a lease and does not occupy a unit.
- Lease creation is the point where unit availability and overlapping lease rules are enforced.
- Recording payment updates the rent ledger and activity history; it does not initiate a payment gateway transaction.
- The tenant portal is a separate role experience, not a reduced view of the Owner/Admin dashboard.

## 11. Review checklist and decisions needed

Please review these items before high-fidelity screen designs are finalized:

1. **Dashboard priorities:** Are the proposed metric cards and Needs attention queue the right first view for Owner/Admin?
2. **Property hierarchy:** Is the property detail tab structure sufficient, or should Buildings & Units be the default landing tab?
3. **Tenant invitations:** Should a tenant be invited from the Tenant directory, the Unit page, or both? The current design supports both entry points.
4. **Tenant document visibility (D04 confirmed):** Each tenant sees their lease/draft, relevant receipts/statements and documents explicitly shared with all lease parties; identity and verification documents remain private to the submitting tenant and authorized reviewers.
5. **Joint tenancy (D01–D03 confirmed):** Shared-rent tenants see the full shared lease balance and payer names on shared transactions. Split-rent tenants see their own transactions with payer identity plus aggregate lease progress, not other tenants' individual transactions. Private payment references remain hidden.
6. **Payment attribution (D03 confirmed):** Show payer names on shared-rent transactions visible to all lease parties; split-rent tenants see payer identity only on their own transactions.
7. **Lease wizard:** Is the five-step flow suitable, or should documents be optional and moved after draft creation?
7. **Branding:** Product logo, final palette and light/dark theme remain undecided; this wireframe intentionally uses neutral placeholders.
8. **Mobile:** Confirm that Owner/Admin mobile should prioritize dashboard and quick operations, while complex bulk/import/report tasks remain web-first.

## 12. Completion criteria for this design slice

- Owner/Admin dashboard and shared shell reviewed.
- Property list, property detail and unit detail reviewed.
- Tenant directory, tenant profile and invite flow reviewed.
- Lease list, lease creation and lease detail reviewed.
- Rent ledger and payment-recording safeguards reviewed.
- Tenant home and lease views reviewed for shared-lease privacy.
- Responsive behavior and critical states accepted.
- Open decisions either resolved or carried forward explicitly.

Only after product-owner approval of these wireframes should high-fidelity visual mockups be treated as approved. Application code remains out of scope until separately authorized.


## Lease workflow consistency addendum (D130–D137)

- Lease party selector distinguishes Legal Tenant, Guarantor and Occupant; primary contact is a separate designation. Explain that guarantors/occupants do not receive tenant portal access by default.
- Lease creation/activation displays a clear unit occupancy conflict if an overlapping exclusive lease exists. Joint tenants are added to the same lease. The server remains authoritative for concurrent conflicts.
- Lease detail shows the current effective terms version and a read-only prior-version history. Renewal and material amendment are explicit actions with effective dates and approval state where configured.
- Draft document preview identifies the exact template version and saved lease data version. Regeneration is explicit and does not erase prior generated copies.
- Move-in/out checklists distinguish individual tenant steps from shared unit steps and show required/optional status, owner and progress.
- Rent schedule editor previews future affected periods. Existing generated dues are not silently rewritten; corrections use a separate authorized workflow with reason/approval.
- Rent due generation and lease expiry reminders are background operations with visible safe status where useful; reminders never imply automatic renewal or payment collection.



## Lease calculation and settlement UI addendum (D138–D142)

- Lease date fields identify inclusive start/end dates and organization timezone. Partial-period rent preview explains billing-period days, occupied days, daily rate and rounded total.
- Custom rent schedule editor requires interval/unit, first due date and period boundaries. Rent-increase flow shows prior/new amount, effective date, reason and affected future dues before confirmation.
- Split-rent preview displays each party's responsibility and aggregate total; rounding remainder is visibly reconciled. Overpayment credits are labelled as lease-level (shared) or party-level (split), never silently transferred.
- Late-fee setup is opt-in and clearly displays fixed/percentage basis, grace period and one-time application; show fees separately from rent and provide authorized waiver/correction history.
- Deposit ledger records contribution by tenant where known. Settlement preview shows proportional allocation based on recorded contributions; any alternative requires explicit per-party amounts and reason, with reconciliation before saving.


### Manual rent payment capture and receipt — confirmed defaults (D143–D157)
- Record only payments an authorized user confirms were actually received; do not build gateway checkout, auto-debit or bank-feed integrations in MVP.
- Capture positive amount, currency, actual received date, method (Cash/UPI/Bank Transfer/Cheque/Card/Other), optional reference and note. Never collect card/bank authentication secrets.
- Store received date separately from record-created timestamp; use organization timezone for date interpretation.
- Generate a unique organization-scoped receipt number after successful save; never reuse numbers after reversal and allow gaps.
- Generate a downloadable/shareable receipt from the committed record. Label it as a payment receipt, not a tax invoice or proof of bank settlement.
- Preserve original receipt and payment history; any correction/reversal is a linked audited event, never a silent overwrite or deletion.
- Show fully allocated, partially allocated and unallocated states distinctly. Keep unallocated funds visible to authorized users; do not auto-allocate before allocation policy approval.
- Warn about likely duplicate records but do not auto-merge/reject based on similarity; use idempotency for retries.
- Provide a paginated, permission-filtered payment list with newest received first and basic property/lease/tenant/date/method/allocation filters.
- Enforce D01–D04 shared/split-rent tenant visibility for payment rows, payer identity, receipts and private references.
- Preserve form data on validation/network errors and require an explicit save confirmation.

**Blocked pending product-owner approval:** partial-payment allocation order and scope; allocation across rent/fees/deposits; cheque clearance; overpayment/advance credits; correction/reversal/refund/chargeback policy and authority; external reconciliation scope. Do not implement assumptions for these items.


### Rent collection UX and statement defaults (D158–D172)
- Show a clear allocation preview before committing a payment: FIFO order, rent dues covered, remaining amount and any unapplied credit. The user must confirm the allocation; the server validates scope and order.
- Payment and rent due details show separate statuses for receipt, allocation, cheque clearance and reconciliation; do not collapse these into a misleading single “paid” label.
- Balance cards distinguish total due, allocated/paid, unapplied credit, outstanding and overdue. Show pending cheque clearance separately.
- Provide read-only statements with period selector, opening/closing balance and linked transaction details. PDF is available to permitted tenants and organization users; CSV is organization-user-only with export permission.
- Use accessible status labels and clear explanations for Pending Clearance, Unapplied Credit, Reversed, Refunded and Under Review. A dispute flag never implies that a balance is waived.
- Preserve filters and statement period when navigating between a balance summary and its transactions; never expose restricted split-rent transaction rows in aggregated views.
## Rent ledger and statement wireframe addendum — D173–D177

- Add a separate **Opening balance** action for authorized users. Capture as-of date, shared-lease or split-tenant responsibility, amount, reason and source/evidence; preview the impact before commit.
- Add a separate **Import historical transactions** workflow with upload, validation summary, row-level preview, duplicate/error review and explicit commit. Identify imported records as historical; do not generate fabricated payment receipts.
- Add **Waive / write off** as a distinct adjustment action on a due/fee. Show amount, reason, approval path and resulting balance; never represent it as a payment or refund.
- Tenant rent details include **Report a payment/rent issue** for a specific due/payment, reason and optional evidence. Show Under Review and organization response while clarifying that a dispute does not itself pause charges or alter balances.
- Statement screen provides period selection and **Generate statement** on demand. No automatic monthly statement email/scheduled delivery in MVP.
- Payment capture displays the permitted backdating window. Exceptional older dates require Owner/Admin authorization and reason. Show received date and posting date separately when different.
- Preserve issued-statement generation history; subsequent statements include linked corrections without silently overwriting prior issuance records.

## Rent reminders and overdue follow-up wireframe addendum — D178–D181

- Add an organization **Rent reminder policy** settings panel with default stages: 7 days before due, due date, 3 days overdue and 7 days overdue. Provide simple interval editing and optional-stage disablement for Owner/Admin.
- Payment/rent details display the next applicable reminder stage only where useful; a fully settled due has no further routine reminders.
- Tenant notification examples use “Shared lease” context for shared rent and the tenant's own due/responsibility for split rent. Never show other split-rent parties' amounts or transactions.
- Finance workspace includes an overdue alert and one internal follow-up task after 3 days overdue. Do not add automated legal notice or enforcement actions.
- Backdated payment capture shows the configured 30-day default window and routes older dates through the exceptional Owner/Admin authorization and reason flow.

## Payment confirmations and overdue follow-up wireframe addendum — D182–D185

- Payment success screen shows receipt details and a notification/receipt confirmation. Cheque Pending Clearance screen/status remains visually distinct from Cleared.
- Tenant rent due card and reminder preview show remaining outstanding amount after partial allocation; fully settled dues no longer show routine reminder stages.
- Finance overdue queue shows property, due reference, outstanding amount, age and designated assignee/queue. Authorized users can reassign, with actor/time history.
- Disputed due/payment detail shows Under Review. Reminder preview uses neutral language while continuing to show the outstanding amount; no controls imply an automatic pause or resolution.

### Rent collection controls wireframe addendum (D186–D189)
- Owner/Admin dashboard/notification area: one alert when a due reaches 7 days overdue, with a link to the authorized overdue detail.
- Tenant due/payment detail: optional “Submit payment proof” action, evidence upload and Pending Review state; explicit note that submission does not confirm payment.
- Finance payment detail: authorized users see confirm/clear/apply-credit/refund/reversal actions according to scoped permissions; tenant view excludes ledger mutation controls.
- Receipt detail: authenticated “Download PDF” action for permitted receipts; no public link or unauthenticated preview.

### Payment evidence lifecycle wireframe addendum (D190–D193)
- Tenant due/payment claim: “Add payment proof” remains available for additional submissions; show a chronological list of the tenant's own submissions and statuses.
- Finance evidence review: show each file/submission with uploader/time and review history; actions Accepted, Rejected and More Information Required require a reason. Include a clear note: “Evidence review does not confirm payment.”
- Tenant notification/deep link: generic status-change notification opens the authenticated evidence detail, where the outcome/reason is displayed after authorization.
- Retention/deletion controls are restricted to authorized administrative workflows and preserve required financial/audit history.

### Financial audit and export wireframe addendum (D194–D197)
- Financial record detail: read-only linked audit timeline for authorized roles, including actor, timestamp, action, reason and outcome; failed attempts are visually distinct from committed events.
- Payment/allocation list: authorized finance users see an Export CSV action with current filters/date range summarized before generation.
- Export history/detail: show requester, timestamp, export scope and status to authorized roles; file retrieval requires authenticated permission.
- Financial action error state: show failure/rejection clearly, retain safe retry context and do not display a successful receipt, allocation or balance change.

## Financial reporting and rent performance wireframe addendum — D198–D201

- **Rent Collection Summary:** month/custom-period selector; separate cards or rows for Due, Collected/Allocated, Outstanding, Overdue and Unapplied Credits; optional trend/period comparison only where data is available.
- **Property Performance:** authorized property list with drill-down to building and unit; show relevant due/collected/outstanding/overdue figures without exposing restricted split-tenant detail.
- **Rent Aging:** four buckets (1–30, 31–60, 61–90, over 90 days), each showing outstanding amount and due count; selecting a bucket opens the authorized filtered dues list. Show an as-of timestamp.
- **Report Export:** Export PDF / Export CSV controls for permitted users; confirmation preview summarizes date range, filters and scope. Show export status/history to authorized roles and require authenticated file retrieval.
- Empty/loading/error states must be distinct; report navigation should preserve selected date range and filters. Exports do not change source financial records.

## Financial report date semantics and drill-down wireframe addendum — D202–D205

- Collection Summary: label collection basis as received/cleared date; separate Pending Clearance cheques from collected totals. Show recorded date in transaction details where different.
- Outstanding/Aging Report: display an “As of [date]” label and organization timezone; calculate only from events effective on/before that date.
- Report History: list report type, generation timestamp, period, filters and as-of date. Provide access to prior immutable snapshots; later corrections appear only in newly generated/current reports as appropriate.
- Metric drill-down: selecting Due, Collected, Outstanding, Overdue or Unapplied Credits opens the permission-filtered contributing records. Display a reconciled subtotal and preserve report filters/date context.
- Drill-down and snapshot downloads require authentication and current authorization; do not expose restricted split-tenant or unassigned-property records.

## Financial report safeguards and access history — D206–D209

- Report header: display organization currency and report period/as-of context. If multiple currencies are present, render separate totals by currency and no combined grand total.
- Amount cells and summaries: use ledger-consistent currency precision and rounding; summary totals must reconcile with detail rows.
- Empty/error states: distinguish “No activity” for a complete period from “Data incomplete” or “Data unavailable.” Never use zero as a placeholder for missing data.
- Report/snapshot access: viewing a sensitive report or saved snapshot is audited separately from exporting it. Audit history is visible only to authorized roles; report access never bypasses current permission checks.

## Saved report views and templates — D210–D213

- Report toolbar: provide “Save view” for personal filters, date range and display settings; make clear that reopening reruns the report rather than restoring old data.
- Saved Views screen/section: list the current user's saved configurations with rename, update and delete actions; do not expose another user's personal views.
- Organization Templates: Owners/Admins can create, edit and publish reusable report configurations. Members can select templates only for reports and data they are independently authorized to access.
- Sharing/access: report and snapshot destinations require sign-in and current authorization. No public-link or unauthenticated access state.
- MVP report controls contain on-demand generation and authorized manual export only; omit recurring schedules and automated email delivery.

## Saved-view governance and snapshot retention — D214–D217

- Saved Views section: display “N of 20” personal views. At the limit, require explicit deletion or replacement before another view is saved.
- Organization Templates: show Edit, Unpublish and Retire actions only to authorized Owners/Admins. Confirm that historical generated snapshots remain unchanged.
- Invalid saved view: show unavailable filter names and a clear “Edit filters” path; keep the saved view, disable Run until corrected and never run a broadened query.
- Report History/Snapshot details: show retention context where appropriate. Retention changes and snapshot deletion are restricted and audited; honor applicable legal holds and obligations.

## Report privacy, template lifecycle and audit protection — D218–D221

- Report results and drill-downs: show only currently authorized fields and records. Suppress unsafe small-group aggregates or counts that could expose restricted tenant information; apply identical rules to charts, exports and snapshots.
- Saved Views: personal views are visible only to their creator. Organization Templates are visibly marked as shared organization configurations and do not bypass data permissions.
- Template history: display retired status for historical references; do not offer retired templates in the new-report template picker.
- Audit History: provide read-only event details to authorized roles. Do not show ordinary edit/delete actions; any exceptional correction is recorded as a separate linked event.

## Report usability and delivery — D222–D235

- Report date picker: presets This Month, Last Month, This Quarter, This Year and Custom Range; show organization timezone.
- Report filter state: restore last-used filters per user/report/organization, separate from saved views; allow clear/reset and validate permissions before running.
- Report layout: summary metrics/charts above paginated detail table; server-calculated totals; stable sort controls and clear page navigation.
- Error state: show Retry while retaining report, filters and date range; no duplicate or mutating action.
- Report catalogue: Rent Collection, Outstanding & Aging, Payment/Allocation History, Tenant/Lease Statements, Occupancy/Vacancy, Lease Expiry, Maintenance Status and Property/Unit Operations. Do not show a custom report builder.
- Export menu: PDF and CSV only, subject to export permission. Exported data matches active filters and authorization.
- Report freshness: label on-demand/live results and immutable snapshots with generated/as-of time; refresh creates a new result/snapshot.
- Empty/data states: distinct Loading, No Activity, Data Incomplete, Data Unavailable and Error/Retry.
- CSV generation safely encodes spreadsheet-formula-like text. Report tables and charts include keyboard/screen-reader support and accessible chart summaries.
- Report fields remain minimal and permission-scoped; do not display unnecessary personal/contact/document data.


## Data Import screens — D236–D249

1. **Import type screen:** supported entities, required permissions, template download, supported CSV/XLSX formats and file/row limits.
2. **Upload and mapping screen:** selected file summary, detected headers, source-to-field mapping, required-field indicators, template version and validation of mapping.
3. **Validation/preview screen:** summary counts for create, explicitly selected update, skip/duplicate and error; row table with source row number, normalized values, match reason and before/after changes for updates. No commit until explicit confirmation.
4. **Commit confirmation:** organization and entity scope, selected updates, expected counts and clear warning that committed imports are not batch-rollbackable.
5. **Import progress/history:** batch reference, initiated by, date/time, status, progress/counts and restricted error-report download. Completed rows remain visible in history.
6. **Correction/retry:** show failed rows and actionable errors; user uploads corrected rows or corrected file, and idempotency prevents already committed rows from being duplicated.

Do not display sensitive values in list previews or error files unless the current user has the relevant field permission. Never expose another organization's import history or uploaded source.


## Bulk operations and export screens — D250–D264
1. **Bulk action selection:** Show permitted actions for the current list, selected count and eligible count. Hide unavailable actions without implying access to restricted records.
2. **Configuration and preview:** Show organization/property scope, exact target records or safe identifiers, action settings, duplicate/ineligible counts and expected outcomes. Require explicit confirmation; no writes occur during preview.
3. **Job progress:** Show job reference, queued/processing state, progress counts and start time. Allow cancellation only before processing begins. Leaving the page does not cancel the job.
4. **Results:** Show completed/skipped/failed counts and per-item safe reason codes. Provide retry for failed eligible items only; successful items remain protected by idempotency.
5. **Bulk notification preview:** Show recipient scope/count, channel, language, template and rendered message. Clearly state preference and deduplication rules; do not expose recipients to one another.
6. **Bulk document mapping:** Show each selected file, explicitly chosen target record and document category, validation status and duplicate/version warning. Require confirmation before linking files.
7. **Export request/history:** Show CSV format, selected columns/filters/scope, queued/processing/ready/failed/expired status, row count and expiry. Download is available only after fresh authentication/authorization; no public links.
8. **Empty/error states:** Distinguish no selected records, no eligible targets, all skipped, partial completion, failure and expired output. Preserve filters and selection context where safe when retrying.


## Support Ticket Management screens — D265–D281
1. **New ticket:** Category, subject, description, optional explicit organization/property link and attachments. Explain ticket visibility before submit; personal/account tickets are requester-private plus authorized platform support.
2. **Requester ticket list:** Only the signed-in requester's tickets, with category, status, last update and pagination. No tickets from other organization members.
3. **Ticket conversation:** Customer-visible replies, status timeline, attachments and resolution summary. Internal notes and support-only metadata are never present in the customer response payload.
4. **Organization ticket view:** Only explicitly linked organization/property tickets, for permitted Owner/Admin or designated roles. Personal tickets are excluded even when requester belongs to the organization.
5. **Support queue:** Authorized support staff see assigned tickets or their authorized queues; support leads/Super Admin can assign/reassign and manage priority/status. Internal notes have a distinct, explicit support-only composer.
6. **Attachment handling:** Show private upload/scan/download status and clear size/type errors; require current ticket permission for every download.
7. **Resolution/reopen:** Support resolution summary and timestamp; requester may reopen within seven calendar days. Afterward, create a new ticket with an optional link to the closed ticket.
8. **Error/empty states:** Distinguish no tickets, no authorized organization tickets, loading, failed submission, failed attachment, unavailable and permission denied. Preserve drafts on recoverable errors.


## Basic bilingual Help Centre screens — D282–D297
1. **Help Centre landing:** Search input, role/topic categories, getting-started guides, featured FAQs and Contact Support entry point.
2. **Search results:** Published article title, summary, category and explicit language label; distinguish no results from search unavailable. Cross-language matches are clearly labeled.
3. **Article detail:** Language selector/fallback notice, accessible headings and step-by-step content, descriptive links, instructional images with alt text/equivalent text, optional Yes/No helpfulness feedback and Contact Support.
4. **Contact Support handoff:** Show the referenced article and optional current-page context in a ticket draft; user reviews and confirms before submission. Existing ticket permissions apply.
5. **Content administration list:** Authorized platform administrators/support leads see article, topic, language-version status, publication state and last update; organization admins do not see global publishing controls.
6. **Article editor/preview:** Language-specific title, summary, body, tags, role/topic labels and preview; show Draft/Needs Translation/Ready/Published state and reviewer/publisher actions.
7. **Version and publication history:** Show author, reviewer/publisher, version, change summary and timestamps; unpublish/archive preserves history and removes content from ordinary search/navigation.
8. **Analytics overview:** Authorized platform admins see aggregate views, searches, zero-result queries, language distribution and feedback; no cross-organization user-level activity disclosure.


## Privacy and Data Protection screens — D298–D316
1. **Privacy Notice:** Accessible, localized notice with version/effective date, data categories, purposes, sharing, retention and request channels; acknowledgement recorded where appropriate.
2. **Privacy preferences:** Separate optional analytics/marketing controls from essential service/security communications; show purpose-specific explanation and current choice.
3. **Privacy & Data settings:** Profile correction links, privacy request entry, request history/status and policy links. Do not expose administrator-only retention or processor controls to ordinary users.
4. **Privacy request form:** Request type, subject/scope, explanation, identity verification and confirmation. Distinguish account data from organization/tenancy data and visitor enquiry deletion workflow.
5. **Request status/detail:** Submitted, identity verification, under review, pending clarification, approved, partially fulfilled, rejected, completed or failed; show safe explanations and timestamps without internal notes.
6. **Authorized review workspace:** Designated reviewer sees verified scope, request details, clarification, decision and fulfillment checklist. Actions require reason and are audited; retained legal/financial categories are explicitly recorded.
7. **Data export delivery:** Show included scope, exclusions, generation status and expiry. Download requires fresh authentication/current authorization; no public links.
8. **Platform privacy administration:** Restricted data-category/retention register, processor/data-flow register, legal holds, fulfillment events and privacy audit. Access limited to designated platform privacy/operations roles.
9. **Error and safety states:** Explain identity mismatch, inaccessible scope, legal retention exception, pending review, export expiry and partial fulfillment without revealing third-party data or security details.


## Backup and Recovery — operational wireframe requirements
- No backup-management screens for landlords, property managers, staff or tenants in MVP.
- Platform operations view (restricted): latest verified recovery point, database/file backup freshness, verification result, retention expiry, failures requiring action and restore-test history.
- Restore flow (restricted): choose recovery point; confirm isolated target; run database/file/tenant-isolation/financial-integrity checks; apply privacy deletion replay; capture approval; explicitly authorize production cutover.
- Clearly distinguish verified backup, failed/partial backup and restore test not yet performed. Do not imply that a backup guarantees successful recovery.


## Offline Mobile — operational wireframe requirements
- Offline dashboard/work area: connection state, last sync time, pending work count and links to supported cached tasks/maintenance/inspection screens only.
- Cached record detail: stale-data timestamp and explicit offline/read-only or draft capability labels.
- Offline draft form: local-save confirmation, attachment staging state and “not yet synced” warning.
- Sync queue: per-item progress, synced/needs-attention/failed states, retry and conflict review; do not show a success state before server acknowledgement.
- Logout/account switch confirmation: identify pending work count and require sync or explicit discard; keep each account/org cache isolated.


## Application Security and Access Protection — screen requirements (D351–D368)

1. **Sign-in:** email/mobile identifier and password; generic failure message; progressive retry/throttle state; no account-existence disclosure.
2. **MFA challenge:** selected verified channel, code entry, expiry/resend feedback and bounded-attempt message. No display of OTP value or bypass path.
3. **MFA settings:** master and separate email/mobile controls consistent with existing policy; show organization/platform requirements and verification status. Changes require recent authentication and audit.
4. **Password recovery:** request and completion screens with generic request confirmation, expiring one-time link/code, password policy feedback and confirmation that active sessions are revoked after success.
5. **Session/security state:** current session and logout action; communicate global session revocation after password reset/security incident. Do not present unimplemented device management.
6. **Privileged action step-up:** prompt for recent password/MFA confirmation before designated high-risk changes; after success return to the pending action without bypassing role/approval checks.
7. **Upload/attachment state:** private upload progress, validation/scan status, rejected-file reason and authorized preview/download. Never show a public permanent URL.
8. **Permission/error states:** generic forbidden/not-found behavior for inaccessible records; safe retry for transient errors; no stack traces, internal identifiers or secret values.
9. **Restricted security operations:** authorized platform/security operators see security event summaries and remediation status; organization users see only permitted organization-scoped events. No ordinary-role edit/delete controls for audit records.

All screens must work responsively and meet existing accessibility/localization requirements. Authentication, recovery and privileged controls must be tested against the server-side rules, not only their visual state.

## Application Monitoring and Operational Observability — screen requirements (D369–D386)

1. **Operations overview:** restricted dashboard cards for API/application availability, latency/error trends, database/resource health, storage, queue/job backlog, notification outcomes and backup freshness. Display last telemetry update and distinguish stale/unavailable data from healthy/zero.
2. **Alert inbox:** severity, service/environment, concise symptom, first/last occurrence, deduplication group, owner, acknowledgement/resolution state and runbook link. Provide authorized acknowledge/assign/resolve actions with audit history.
3. **Service detail:** request rate, latency percentiles, error rate, dependency health and deployment/release context. Do not expose tenant-level business data or raw sensitive payloads.
4. **Background jobs:** safe job reference/type, queue age, lifecycle state, attempts, duration and safe failure code. Show retry only for authorized idempotent jobs; exhausted/stuck jobs remain visible for operator action.
5. **Error detail:** sanitized exception summary, release/environment, trace/correlation ID and redacted stack context. Hide credentials, tokens, OTPs, personal/financial data and request bodies.
6. **Health endpoints:** liveness/readiness for infrastructure checks only; no public detailed diagnostics or configuration disclosure.
7. **Access and empty states:** operations navigation is platform-operator-only. Show distinct no alerts, telemetry unavailable/stale, loading, forbidden and service-degraded states.

All operational views are responsive and accessible. The MVP does not include a public status page, session replay or behavioral analytics dashboard.

## Deployment and Release Operations — MVP Wireframe Notes

**Access:** Platform engineering/release operators only. This is not an organization or tenant feature.

1. **Environment overview:** Separate Local/Development/Staging/Production indicators; show environment identity, service health, deployed release and last deployment. Production is visually distinct without relying on color alone.
2. **Release candidate:** Show immutable version, commit, artifact checksum, source PR/tag, required CI gate results and staging verification. Candidate identity is explicit; no implicit “deploy latest”.
3. **Promotion approval:** Display target environment, exact artifact, migration set and expected impact. Production requires a named authorized approver and explicit confirmation.
4. **Deployment progress:** Show queued/approval/deploy/health-check/smoke-test/completion stages, timestamps and safe operator messages. Success appears only after required checks pass.
5. **Migration status:** List ordered migration identifiers and pending/running/completed/failed state. Provide bounded progress and safe failure details; no database credentials or tenant data.
6. **Rollback/recovery:** Show prior known-good artifact and compatibility status. Offer application rollback only when current schema/data are compatible; otherwise direct operators to forward-fix or controlled recovery. No automatic destructive DB rollback.
7. **Mobile releases:** Separate Android/iOS build/version, signing/release approval, internal test track, store submission and staged rollout. Distinguish native store build from compatible OTA update.
8. **Release history:** Searchable/paginated records with artifact/commit, environment, operator/approver, migration IDs, smoke result and incident/rollback reference.
9. **Access and states:** Restrict actions by environment and role. Distinguish awaiting approval, forbidden, stale status, unavailable telemetry, failed deployment and successful verification.

Conceptual wireframe only; no deployment console, release automation, production infrastructure or application code is implemented by this documentation.

## Production Readiness and Launch Governance — MVP Wireframe Notes

**Access:** Authorized platform release/governance owners only.

1. **Readiness overview:** Environment and candidate release header; grouped gate counts for ownership, dependencies, security/privacy, data/recovery, capacity, product acceptance, accessibility, support/incident, observability and release.
2. **Gate detail:** Gate status, owner, verifier, last checked date, release/environment, evidence links, result and next action. Verified requires evidence. Exceptions show approver, rationale, mitigation, expiry and follow-up.
3. **Blocker queue:** Critical/high blockers sorted by impact and age, with responsible owner and remediation target. Critical security, tenant-isolation, financial-integrity and recovery blockers cannot be dismissed as routine exceptions.
4. **Migration and recovery evidence:** Sanitized rehearsal result, reconciliation checks, backup freshness/integrity, restore exercise and deletion-replay evidence; show missing/stale evidence as unverified.
5. **Acceptance matrix:** Role-based critical workflow results across web/mobile and shared/split tenant visibility; link test run/evidence and outstanding issues.
6. **Go/No-Go approval:** Exact artifact/commit, environment, migration IDs, mobile builds, enabled flags, sign-off owners, residual risks and explicit decision. Material changes require renewed approval.
7. **Pilot control:** Cohort/scope, rollout stage, duration, success/stop criteria, health/support signals, pause/stop/expand decision and responsible approver.
8. **Stabilization:** Daily summary of availability/errors, jobs/queues, backups, incidents, support volume and customer-impacting findings; actions have owners and due dates.
9. **Access and states:** Operator-only controls; evidence authorization; clear blocked, accepted-exception, stale, unavailable and loading states. No public readiness score or customer-facing launch console.

Conceptual wireframe only; no readiness system, tests, evidence collection or production launch was implemented.


## MVP Final Review and Traceability

- Wireframes are explanatory artifacts, not independent authorization or product-policy sources. Apply approved decision IDs and the role/permission matrix when screen details appear inconsistent.
- Show only MVP-approved workflows; mark deferred/post-MVP concepts as out of scope rather than implying they are available.
- For every screen proposed for implementation, maintain links to the corresponding backlog story, decision IDs and role-specific acceptance criteria.
- The readiness and launch-governance wireframes remain conceptual; no readiness dashboard, approval workflow, evidence store or production console has been implemented by this documentation review.
