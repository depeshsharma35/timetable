# Timetable & Study Management Website - Design Philosophy

## Selected Design Approach: **Modern Minimalist Productivity**

### Design Movement
**Bauhaus-inspired Digital Minimalism** with influences from contemporary productivity apps (Notion, Figma, Linear). Clean geometry, purposeful whitespace, and a focus on information hierarchy over decoration.

### Core Principles
1. **Information Clarity**: Every element serves a function. Visual hierarchy guides users through complex timetable data without cognitive overload.
2. **Intentional Minimalism**: Avoid decorative elements; use whitespace and typography to create breathing room and focus.
3. **Functional Elegance**: Subtle interactions and micro-animations that feel natural, not gratuitous.
4. **Accessibility First**: High contrast, readable typography, and intuitive navigation for students of all abilities.

### Color Philosophy
**Soft Gradient Palette with Accent Precision**
- **Primary Background**: Soft off-white (`#FAFBFC`) transitioning to light blue-gray (`#F5F7FA`) for subtle depth
- **Primary Accent**: Deep indigo (`#4F46E5`) for CTAs and key interactions—energetic but professional
- **Secondary Accent**: Warm amber (`#F59E0B`) for warnings and low-attendance alerts—draws attention without aggression
- **Neutral Palette**: Carefully calibrated grays (`#6B7280` → `#1F2937`) for text hierarchy
- **Dark Mode**: Deep charcoal (`#0F172A`) background with soft white text (`#F1F5F9`), maintaining contrast and elegance

**Reasoning**: The indigo-amber combination creates visual tension that guides attention to critical actions (scheduling, attendance warnings) while maintaining a calm, professional aesthetic suitable for academic productivity.

### Layout Paradigm
**Asymmetric Dashboard with Sidebar Navigation**
- Left sidebar (persistent, collapsible): Navigation and quick access
- Main content area: Flexible grid layout that adapts to content type
- Hero section: Full-width asymmetric layout with text on left, visual accent on right
- Feature sections: Alternating left-right layouts to avoid monotony
- Card-based organization: Soft shadows and subtle borders for depth without clutter

### Signature Elements
1. **Soft Rounded Corners**: Consistent use of `border-radius: 12px` for cards and inputs—friendly yet professional
2. **Gradient Dividers**: Subtle horizontal dividers with soft gradients between sections
3. **Floating Action Buttons**: Subtle elevation and hover effects for primary actions
4. **Status Indicators**: Color-coded badges (green for present, red for absent, amber for warnings) with soft backgrounds

### Interaction Philosophy
- **Hover States**: Subtle lift effect (shadow increase) and color shift on interactive elements
- **Transitions**: 200-300ms smooth transitions for state changes (no jarring movements)
- **Feedback**: Toast notifications for confirmations; modal dialogs for critical actions
- **Loading States**: Gentle skeleton loaders instead of spinners for better perceived performance

### Animation Guidelines
- **Page Transitions**: Fade-in with 200ms duration for new pages
- **Card Hover**: Scale 1.02 with shadow increase on hover (200ms ease-out)
- **Button Interactions**: Subtle scale (0.98) on click, smooth color transition on hover
- **Timer Animations**: Smooth countdown with gentle pulse effect when time is running low
- **Attendance Progress Bar**: Animated fill from left to right with color change based on percentage
- **Modal Entrance**: Slide-up from bottom with fade-in (300ms cubic-bezier)

### Typography System
**Font Pairing: Geist + Inter**
- **Display Font**: Geist (600-700 weight) for headings—modern, geometric, and distinctive
- **Body Font**: Inter (400-500 weight) for body text—highly readable and neutral
- **Hierarchy**:
  - H1: Geist 700, 36px (hero titles)
  - H2: Geist 600, 28px (section headers)
  - H3: Geist 600, 20px (card titles)
  - Body: Inter 400, 14-16px (content)
  - Small: Inter 400, 12px (labels, captions)
  - Button Text: Inter 500, 14px (medium weight for emphasis)

**Reasoning**: Geist's geometric forms convey modernity and precision, perfect for a productivity app. Inter's neutrality ensures body text remains readable across all contexts without competing with the design.

---

## Implementation Notes
- Use CSS variables for consistent spacing (8px grid system)
- Apply soft box-shadows: `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)`
- Maintain 1.5-2x line-height for comfortable reading
- Ensure all interactive elements have visible focus states for accessibility
- Use opacity transitions instead of color changes where possible for smoother effects
