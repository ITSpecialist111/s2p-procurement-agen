# Source-to-Pay Procurement Assistant

A conversational web application that streamlines the procurement process from order entry through payment, demonstrating S2C (Source-to-Contract) and P2P (Procure-to-Pay) workflows.

**Experience Qualities**:
1. **Efficient** - Guides users through complex procurement workflows with minimal friction and clear next steps
2. **Intelligent** - Provides smart recommendations for suppliers, contracts, and approvals based on order context
3. **Transparent** - Shows complete visibility into order status, matching logic, and approval requirements at every stage

**Complexity Level**: Light Application (multiple features with basic state)
- Handles conversational order entry, PR creation, supplier matching, and order tracking with persistent state management

## Essential Features

### Feature 1: Natural Language Order Entry
- **Functionality**: Accepts free-form text or predefined templates to create purchase orders
- **Purpose**: Reduces friction in order creation by allowing users to describe needs naturally
- **Trigger**: User types order description or selects quick template
- **Progression**: Welcome screen → Order input (text/template) → Detail extraction → Confirmation → PR creation
- **Success criteria**: Order details correctly parsed and stored with all required fields populated

### Feature 2: Purchase Requisition Creation
- **Functionality**: Converts orders into structured PRs with policy validation and contract matching
- **Purpose**: Ensures compliance and optimal supplier selection before PO generation
- **Trigger**: User confirms order details
- **Progression**: Order confirmed → Policy check → Contract matching → Supplier recommendation → Approval routing → PR generated
- **Success criteria**: PR created with unique number, matched contracts, and recommended supplier

### Feature 3: Supplier Selection & Contract Matching
- **Functionality**: Analyzes available contracts and recommends optimal supplier based on price, performance, and availability
- **Purpose**: Drives cost savings and supplier performance optimization
- **Trigger**: PR creation triggers contract database lookup
- **Progression**: Item lookup → Contract filtering → Score calculation → Recommendation display → User selection
- **Success criteria**: Top 3 suppliers ranked by composite score with pricing and performance data

### Feature 4: Order Tracking Dashboard
- **Functionality**: Shows complete order lifecycle from PR through payment with 3-way match status
- **Purpose**: Provides transparency and allows proactive management of procurement pipeline
- **Trigger**: User searches by PO/PR number or views all orders
- **Progression**: Dashboard view → Order selection → Status detail → Invoice matching → Payment status
- **Success criteria**: Real-time status updates with clear visual indicators for each workflow stage

## Edge Case Handling

- **Missing Order Details** - Prompt for required fields (location, budget code) with helpful suggestions
- **No Matching Contracts** - Display manual procurement option with warning about non-contracted rates
- **Policy Violations** - Block order with clear explanation and required approval level
- **Over Budget** - Flag for additional approval and show budget impact
- **Duplicate Orders** - Detect similar recent orders and confirm intentional reorder

## Design Direction

The design should feel professional, trustworthy, and efficient - like a premium enterprise software tool. The interface balances data density with clarity, using clean layouts and purposeful color to communicate status and importance. Minimal yet rich - every element serves the user's workflow without decoration.

## Color Selection

**Triadic** - Using blue (trust/corporate), orange (action/urgency), and green (success/approval) to create a balanced enterprise palette that communicates status clearly.

- **Primary Color**: Deep Blue `oklch(0.45 0.15 250)` - Communicates corporate reliability and trust, used for primary actions and navigation
- **Secondary Colors**: 
  - Slate Gray `oklch(0.55 0.02 250)` - Professional supporting color for secondary actions and containers
  - Warm Orange `oklch(0.70 0.15 50)` - Draws attention to pending actions and urgent items
- **Accent Color**: Vibrant Blue `oklch(0.55 0.20 250)` - Highlights interactive elements and active states
- **Foreground/Background Pairings**:
  - Background (Light Gray #FAFAFA / oklch(0.98 0 0)): Dark text (#1a1a1a / oklch(0.20 0 0)) - Ratio 16.5:1 ✓
  - Card (White #FFFFFF / oklch(1 0 0)): Dark text (#1a1a1a / oklch(0.20 0 0)) - Ratio 18.5:1 ✓
  - Primary (Deep Blue): White text (#FFFFFF / oklch(1 0 0)) - Ratio 7.2:1 ✓
  - Secondary (Slate): Dark text (#1a1a1a / oklch(0.20 0 0)) - Ratio 5.1:1 ✓
  - Accent (Vibrant Blue): White text (#FFFFFF / oklch(1 0 0)) - Ratio 4.8:1 ✓
  - Muted (Light Slate #F1F5F9): Muted text (#64748b / oklch(0.55 0.02 250)) - Ratio 4.6:1 ✓

## Font Selection

Professional, legible sans-serif that conveys clarity and modern enterprise software. Inter provides excellent readability at all sizes with its carefully crafted letter spacing.

- **Typographic Hierarchy**:
  - H1 (Page Title): Inter SemiBold / 32px / -0.02em letter spacing / 1.2 line height
  - H2 (Section Header): Inter SemiBold / 24px / -0.01em letter spacing / 1.3 line height
  - H3 (Card Title): Inter Medium / 18px / normal spacing / 1.4 line height
  - Body (Content): Inter Regular / 15px / normal spacing / 1.6 line height
  - Small (Meta): Inter Regular / 13px / normal spacing / 1.5 line height
  - Button: Inter Medium / 15px / normal spacing

## Animations

Subtle and purposeful - animations guide attention to status changes, form validation, and workflow progression without delaying the user. Quick transitions (200-300ms) maintain professional pace.

- **Purposeful Meaning**: Use gentle fade-ins for status updates, smooth slide transitions between workflow stages, and subtle scale on interactive elements
- **Hierarchy of Movement**: 
  1. Critical status changes (order approved, policy violation) - prominent but not jarring
  2. Conversational responses and recommendations - gentle appearance
  3. Navigation transitions - smooth slides
  4. Hover states - instant scale/color shifts

## Component Selection

- **Components**: 
  - Dialog (order confirmation, policy warnings)
  - Card (order summaries, supplier recommendations, tracking status)
  - Input + Textarea (natural language order entry)
  - Button (primary actions, template selection)
  - Badge (status indicators, approval levels)
  - Tabs (switching between order entry, tracking, history)
  - Table (supplier comparison, order history)
  - Progress (order lifecycle stages)
  - Separator (visual section breaks)
  - ScrollArea (long order lists)
  
- **Customizations**: 
  - Custom chat-style message bubbles for conversational interface
  - Custom timeline component for order tracking progression
  - Custom supplier comparison cards with score visualization
  
- **States**: 
  - Buttons: Default with shadow, hover with lift, active with deeper color, disabled with opacity
  - Inputs: Default with subtle border, focus with accent ring, error with red border, success with green checkmark
  - Cards: Elevated shadow on hover for interactive items
  
- **Icon Selection**: 
  - ShoppingCart (order entry)
  - ClipboardText (PR creation)
  - Buildings (supplier selection)
  - CheckCircle (approval/success)
  - Warning (policy issues)
  - Truck (delivery tracking)
  - Receipt (invoicing)
  - CreditCard (payment)
  
- **Spacing**: 
  - Container padding: 6 (24px)
  - Card padding: 4-6 (16-24px)
  - Section gaps: 8 (32px)
  - Element gaps: 4 (16px)
  - Inline gaps: 2 (8px)
  
- **Mobile**: 
  - Stack supplier comparison cards vertically on mobile
  - Collapse navigation to hamburger menu
  - Full-width cards and inputs
  - Larger touch targets (min 44px)
  - Simplified table views with expandable rows
