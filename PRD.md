# Microsoft 365 Copilot Procurement Agent

An adaptive card-based procurement agent that lives within Microsoft 365 Copilot, enabling users to quickly submit purchase requests through conversational UI and structured forms.

**Experience Qualities**:
1. **Conversational** - Feels like chatting with a helpful procurement assistant that understands natural requests
2. **Immediate** - Adaptive card interface provides quick, structured input without leaving the Copilot experience
3. **Intelligent** - Provides smart field suggestions, validation, and contextual help as users fill out requests

**Complexity Level**: Micro Tool (single-purpose)
- Focused on rapid order submission with smart parsing and validation, presenting as an embedded Copilot agent experience

## Essential Features

### Feature 1: Adaptive Order Card Interface
- **Functionality**: Presents an adaptive card-style form for structured order submission with intelligent field suggestions
- **Purpose**: Enables fast, error-free order submission without leaving the Copilot chat interface
- **Trigger**: User opens the agent or types a procurement-related request
- **Progression**: Agent greeting → Adaptive card display → Field completion → Validation → Submission confirmation
- **Success criteria**: All required fields captured with smart defaults and validation, order submitted successfully

### Feature 2: Natural Language Order Parsing
- **Functionality**: Interprets user's natural language requests and pre-fills the adaptive card fields
- **Purpose**: Allows users to quickly start with a conversational request before structured input
- **Trigger**: User describes what they need in chat ("I need 10 laptops for the London office")
- **Progression**: User message → LLM parsing → Card pre-populated → User reviews/edits → Submit
- **Success criteria**: Accurate extraction of items, quantities, locations, and urgency from natural text

### Feature 3: Smart Field Suggestions
- **Functionality**: Provides contextual suggestions for delivery locations, budget codes, departments, and common items
- **Purpose**: Speeds up form completion and reduces errors through guided input
- **Trigger**: User focuses on a field or begins typing
- **Progression**: Field focus → Suggestion display → Selection → Validation → Next field
- **Success criteria**: Relevant suggestions appear instantly, selections auto-complete fields correctly

### Feature 4: Order History & Quick Reorder
- **Functionality**: Displays recent orders and allows one-click reordering with adjustments
- **Purpose**: Enables rapid reordering of frequently purchased items
- **Trigger**: User views order history or says "reorder laptops"
- **Progression**: History view → Order selection → Card pre-filled → Adjustments → Submit
- **Success criteria**: Past orders retrieved, card populated accurately, submission creates new order

## Edge Case Handling

- **Incomplete Description** - Agent prompts for missing details ("What location should I deliver to?")
- **Invalid Items** - Suggests closest catalog matches or requests more specificity
- **Over Budget Threshold** - Displays warning and suggests approval requirements before submission
- **Ambiguous Quantity** - Confirms interpretation ("Did you mean 10 or 10 boxes?")
- **No Recent Orders** - Shows category-based item browser instead of reorder options

## Design Direction

The design should feel like a natural extension of Microsoft 365 Copilot - clean, card-based, and conversational. The interface uses the familiar Copilot aesthetic with soft shadows, rounded corners, and a calm color palette that focuses attention on the form without visual noise.

## Color Selection

**Analogous** - Shades of blue-purple creating a cohesive Copilot-like experience that feels calm, trustworthy, and professional.

- **Primary Color**: Copilot Blue `oklch(0.50 0.14 250)` - Familiar M365 Copilot brand color for primary actions and headers
- **Secondary Colors**: 
  - Soft Slate `oklch(0.92 0.01 250)` - Light background for card sections and input areas
  - Deep Navy `oklch(0.25 0.05 250)` - Text and strong emphasis elements
- **Accent Color**: Bright Purple-Blue `oklch(0.60 0.18 270)` - Interactive highlights and active states
- **Foreground/Background Pairings**:
  - Background (White #FFFFFF / oklch(1 0 0)): Dark Navy (#1e293b / oklch(0.25 0.05 250)) - Ratio 12.5:1 ✓
  - Card (Soft White #F8FAFC / oklch(0.99 0.01 250)): Dark Navy - Ratio 11.8:1 ✓
  - Primary (Copilot Blue): White text (#FFFFFF) - Ratio 6.2:1 ✓
  - Secondary (Soft Slate): Dark Navy - Ratio 8.5:1 ✓
  - Accent (Bright Purple-Blue): White text - Ratio 5.1:1 ✓
  - Muted (Light Slate): Muted Navy (#475569 / oklch(0.45 0.03 250)) - Ratio 4.7:1 ✓

## Font Selection

Segoe UI matches the Microsoft 365 ecosystem, providing familiarity and excellent readability. The font choice creates visual continuity with the Copilot interface users know.

- **Typographic Hierarchy**:
  - H1 (Agent Title): Segoe UI Semibold / 24px / tight letter spacing / 1.3 line height
  - H2 (Card Header): Segoe UI Semibold / 18px / normal spacing / 1.4 line height
  - H3 (Section Label): Segoe UI Regular / 14px / normal spacing / 1.4 line height
  - Body (Content): Segoe UI Regular / 14px / normal spacing / 1.6 line height
  - Small (Helper): Segoe UI Regular / 12px / normal spacing / 1.5 line height
  - Button: Segoe UI Semibold / 14px / normal spacing

## Animations

Gentle and responsive - animations should feel like the Microsoft Copilot experience with smooth, quick transitions that guide without delaying. Card appearances use subtle fade-ups, and field interactions provide immediate visual feedback.

- **Purposeful Meaning**: Adaptive card slides up smoothly on appearance, field focus highlights with gentle glow, validation feedback appears with subtle bounce
- **Hierarchy of Movement**: 
  1. Agent responses and card appearance - smooth fade-up (300ms)
  2. Field interactions - instant highlight/glow
  3. Validation messages - quick fade-in (200ms)
  4. Submit success - satisfying check animation (400ms)

## Component Selection

- **Components**: 
  - Card (main adaptive card container, item display)
  - Input (text fields for location, department, special requests)
  - Label (field labels with helper text)
  - Button (primary submit, secondary actions, quick templates)
  - Badge (urgency indicators, category tags)
  - Select (dropdowns for budget codes, departments, urgency)
  - Separator (visual breaks between card sections)
  - ScrollArea (scrollable item lists and order history)
  - Textarea (special requirements, natural language input)
  
- **Customizations**: 
  - Adaptive card-style container with elevated shadow and rounded corners
  - Chat message bubble component for agent responses
  - Quick action chip buttons for common phrases
  - Inline validation indicators with icon + message
  
- **States**: 
  - Buttons: Soft shadow default, subtle lift on hover, pressed state with scale, disabled with reduced opacity
  - Inputs: Subtle border default, blue glow ring on focus, green border on valid, red border with shake on error
  - Card: Slight elevation shadow, hover lift for interactive cards
  
- **Icon Selection**: 
  - ShoppingCart (primary agent icon)
  - Package (item/product icons)
  - MapPin (delivery location)
  - Calendar (delivery dates)
  - Sparkle (AI suggestions)
  - CheckCircle (validation success)
  - Warning (validation errors)
  - Clock (urgency indicators)
  
- **Spacing**: 
  - Card padding: 6 (24px)
  - Section gaps: 4 (16px)
  - Field gaps: 3 (12px)
  - Inline gaps: 2 (8px)
  - Agent message padding: 4 (16px)
  
- **Mobile**: 
  - Full-width card container
  - Stack all fields vertically
  - Larger touch targets (min 44px) for all interactive elements
  - Bottom sheet style for dropdowns
  - Sticky submit button at bottom
