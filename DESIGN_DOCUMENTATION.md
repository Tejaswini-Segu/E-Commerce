# Design Documentation

## Overview

This document provides a comprehensive guide to the eCommerce UI design system, Figma components, and their implementation in React code.

**Figma Design File**: [Ecommerce-web-application-UI](https://www.figma.com/design/j3NWnHK91LROeT5DFB0vPD/Ecommerce-web-application-UI)

---

## Design System

### Color Palette

| Color | Usage | Hex | CSS Variable |
|-------|-------|-----|--------------|
| Primary | CTAs, Links, Highlights | `#3B82F6` | `--primary` |
| Secondary | Accents, Badges | `#8B5CF6` | `--secondary` |
| Destructive | Delete, Error | `#EF4444` | `--destructive` |
| Success | Confirmations | `#10B981` | `--success` |
| Warning | Alerts | `#F59E0B` | `--warning` |
| Background | Page BG | `#FFFFFF` | `--background` |
| Foreground | Text | `#1F2937` | `--foreground` |
| Border | Dividers | `#E5E7EB` | `--border` |
| Muted | Disabled, Subtle | `#9CA3AF` | `--muted-foreground` |

### Typography

| Role | Font | Size | Weight | Line Height |
|------|------|------|--------|-------------|
| H1 - Page Title | Inter | 32px | 700 | 1.2 |
| H2 - Section | Inter | 24px | 700 | 1.3 |
| H3 - Subsection | Inter | 20px | 600 | 1.4 |
| Body - Regular | Inter | 16px | 400 | 1.5 |
| Body - Small | Inter | 14px | 400 | 1.6 |
| Caption | Inter | 12px | 400 | 1.5 |
| Button | Inter | 16px | 600 | 1.5 |

### Spacing System

- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px

### Border Radius

- **sm**: 4px
- **md**: 8px
- **lg**: 12px
- **full**: 9999px

---

## Component Library

### 1. Button Component

**Design File**: Frame "Button" in Figma  
**React Component**: `src/app/components/ui/button.tsx`

#### Variants
- **Primary**: Blue background, white text (default CTA)
- **Secondary**: Purple background, white text (alternative action)
- **Outline**: Transparent, bordered, colored text
- **Ghost**: No background, no border, colored text
- **Destructive**: Red background, white text (delete/cancel)

#### Sizes
- **sm**: 32px height, 12px padding
- **md**: 40px height, 16px padding (default)
- **lg**: 48px height, 20px padding

#### States
- **Default**: Normal state
- **Hover**: Opacity increase, shadow
- **Active**: Darker shade
- **Disabled**: 50% opacity, cursor-not-allowed
- **Loading**: Spinner icon

#### Usage Example
```tsx
<Button variant="primary" size="md">
  Add to Cart
</Button>
```

---

### 2. Card Component

**Design File**: Frame "Card" in Figma  
**React Component**: `src/app/components/ui/card.tsx`

#### Structure
- **CardHeader**: Title section with optional icon
- **CardContent**: Main content area
- **CardFooter**: Action buttons or metadata

#### Properties
- Border: 1px solid #E5E7EB
- Border Radius: 8px
- Padding: 16px
- Shadow: 0 1px 3px rgba(0,0,0,0.1)

#### Usage Example (ProductCard)
```tsx
<Card>
  <CardHeader>
    <h3>Product Name</h3>
  </CardHeader>
  <CardContent>
    <img src={product.image} alt={product.name} />
  </CardContent>
  <CardFooter>
    <Button>View Details</Button>
  </CardFooter>
</Card>
```

---

### 3. Product Card

**Design File**: Frame "ProductCard" in Figma  
**React Component**: `src/app/components/ProductCard.tsx`

#### Design Specifications
- **Layout**: Vertical card layout
- **Dimensions**: 240px width, 380px height
- **Image**: 240x160px aspect ratio (3:2)
- **Background**: White with hover elevation
- **Spacing**: 12px internal padding

#### Visual Hierarchy
1. **Product Image** (top)
   - Fallback: Gray placeholder
   - Hover: 5% overlay, "View Details" button appears
   
2. **Product Name** (16px, bold)
   - Max 2 lines, truncated with ellipsis
   
3. **Category Badge** (small, muted)
   - Optional, positioned bottom-left of image
   
4. **Rating System** (20px width)
   - 5-star rating display
   - Review count in muted text
   
5. **Price Section** (24px bold)
   - Original price (strikethrough) if on sale
   - Discount badge if >20% off
   
6. **CTA Button** (full width)
   - Primary button: "Add to Cart"
   - Disabled if out of stock

#### Responsive Behavior
- **Mobile** (<640px): Single column, full width
- **Tablet** (640-1024px): 2 columns
- **Desktop** (>1024px): 3-4 columns

---

### 4. Header Component

**Design File**: Frame "Header" in Figma  
**React Component**: `src/app/components/Header.tsx`

#### Layout
- **Logo Section**: 40px left margin
  - Logo: 32x32px SVG
  - Text: "ShopHub" (bold, 20px)
  
- **Search Bar**: Centered, max-width 400px
  - Icon: Search icon (20px)
  - Input: 40px height
  - Placeholder: "Search products..."
  
- **Right Section**: Flex row, 16px gap
  - Cart Icon: Badge with count
  - User Menu: Dropdown for logged-in users
  - Auth Links: Login/Signup buttons for guests

#### States
- **Desktop** (>768px): Full layout with search
- **Mobile** (<768px): Hamburger menu, search icon
- **Sticky**: Position: sticky, top: 0, z-index: 50

---

### 5. Footer Component

**Design File**: Frame "Footer" in Figma  
**React Component**: `src/app/components/Footer.tsx`

#### Sections
1. **Categories** - Clickable category links
2. **Support** - Help, FAQ, Contact
3. **Company** - About, Careers, Blog
4. **Legal** - Privacy, Terms, Cookies
5. **Newsletter** - Email subscription input

#### Design
- **Background**: Dark gray (#1F2937)
- **Text**: White for headings, #9CA3AF for links
- **Layout**: 4-column grid on desktop, stacked on mobile
- **Bottom Bar**: Copyright, social links

---

### 6. Product Detail Page

**Design File**: Frame "ProductDetail" in Figma  
**React Component**: `src/app/pages/ProductDetail.tsx`

#### Layout
- **Left Section** (60%): Image gallery
  - Main image: 400x500px
  - Thumbnails: 4 small images below
  - Zoom on hover (desktop)
  - Gallery carousel (mobile)

- **Right Section** (40%): Details
  - Product name (H1)
  - Rating & reviews
  - Price section with original/sale prices
  - Specifications list
  - Quantity selector
  - Add to Cart button
  - Wishlist/Share buttons

#### Responsive
- **Desktop**: Side-by-side layout
- **Mobile**: Stacked layout with sticky CTA

---

### 7. Cart Page

**Design File**: Frame "Cart" in Figma  
**React Component**: `src/app/pages/Cart.tsx`

#### Sections
1. **Cart Items List**
   - Product image (80x80px)
   - Product name with link
   - Price per unit
   - Quantity controls (+/- buttons)
   - Remove button
   - Line total

2. **Order Summary** (sidebar on desktop, below on mobile)
   - Subtotal
   - Shipping cost
   - Tax (estimated)
   - Total (bold, 24px)
   - Checkout button

#### Empty State
- Icon: Shopping cart with line-through
- Text: "Your cart is empty"
- Link: "Continue Shopping"

---

### 8. Checkout Page

**Design File**: Frame "Checkout" in Figma  
**React Component**: `src/app/pages/Checkout.tsx`

#### Sections
1. **Form Section**
   - Shipping address (street, city, state, zip)
   - Billing address (checkbox to match shipping)
   - Payment method selector
   - Promo code input

2. **Order Summary** (sidebar)
   - Item count
   - Subtotal, tax, shipping
   - Grand total
   - Place Order button

#### Form Validation
- Required fields marked with asterisk
- Error messages in red below field
- Submit disabled until valid

---

### 9. Authentication Pages

**Design Files**: "Login" & "Signup" frames in Figma  
**React Components**: 
- `src/app/pages/Login.tsx`
- `src/app/pages/SignUp.tsx`

#### Login Form
- Email input with validation
- Password input (masked)
- "Remember me" checkbox
- Login button
- "Don't have an account? Sign up" link

#### Signup Form
- Full name input
- Email input
- Password input
- Confirm password input
- Terms & conditions checkbox
- Signup button
- "Already have an account? Login" link

#### Styling
- Form width: 400px max
- Centered on page
- Background: subtle gradient
- Card container with shadow

---

## Figma to React Code Generation (MCP Integration)

### Process Overview

1. **Design in Figma** with naming conventions
2. **Export Components** via Figma MCP
3. **Generate React Code** (JSX + Tailwind)
4. **Customize** for project needs
5. **Add Interactivity** (state, handlers, validation)

### Code Connect Mappings

Figma components automatically map to React components via Code Connect:

```
Figma Frame → React Component
"Button/Primary" → src/app/components/ui/button.tsx
"Card" → src/app/components/ui/card.tsx
"ProductCard" → src/app/components/ProductCard.tsx
"Header" → src/app/components/Header.tsx
"Footer" → src/app/components/Footer.tsx
```

### Generated Code Pattern

**Figma Export**:
```jsx
<div className="flex gap-4 p-4 border rounded-lg">
  <img src="product.jpg" />
  <div>
    <h3>Product Name</h3>
    <p>$99.99</p>
  </div>
</div>
```

**Enhanced React Component**:
```tsx
export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const [loading, setLoading] = useState(false);
  
  const handleAddToCart = async () => {
    setLoading(true);
    // Add to cart logic
    setLoading(false);
  };

  return (
    <Card className="hover:shadow-lg transition">
      <CardContent className="p-4">
        <ImageWithFallback src={product.image} alt={product.name} />
        <h3 className="text-lg font-bold mt-2">{product.name}</h3>
        <p className="text-primary font-bold">${product.price}</p>
        <Button onClick={handleAddToCart} disabled={loading}>
          {loading ? "Adding..." : "Add to Cart"}
        </Button>
      </CardContent>
    </Card>
  );
};
```

---

## Responsive Breakpoints

```css
Mobile: 0px - 639px
Tablet: 640px - 1023px
Desktop: 1024px - 1535px
Large: 1536px+
```

**Tailwind Prefixes**:
- `sm:` (640px)
- `md:` (768px)
- `lg:` (1024px)
- `xl:` (1280px)
- `2xl:` (1536px)

---

## Accessibility Standards (WCAG 2.1 AA)

✅ **Color Contrast**: All text meets 4.5:1 ratio for normal text, 3:1 for large  
✅ **Semantic HTML**: Proper heading hierarchy, landmarks  
✅ **ARIA Labels**: Buttons, icons, form fields  
✅ **Keyboard Navigation**: All interactive elements accessible via Tab  
✅ **Focus Indicators**: Visible focus rings on all inputs  
✅ **Alt Text**: All images have descriptive alt text  
✅ **Form Labels**: All inputs have associated labels  

---

## File Structure

```
src/
├── app/
│   ├── components/
│   │   ├── ui/               <-- Generated from Figma
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── ... 30+ components
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   ├── ProductCard.tsx   <-- Figma-exported, customized
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Products.tsx
│   │   ├── ProductDetail.tsx
│   │   ├── Cart.tsx
│   │   ├── Checkout.tsx
│   │   ├── Login.tsx
│   │   └── SignUp.tsx
│   └── layouts/
│       └── RootLayout.tsx
└── styles/
    ├── theme.css            <-- Design tokens
    ├── tailwind.css
    └── fonts.css
```

---

## Versioning & Updates

**Current Design Version**: 1.0.0 (March 2024)  
**Last Updated**: March 18, 2024  
**Figma Sync Status**: In Sync ✓

---

## References

- [Figma Design File](https://www.figma.com/design/j3NWnHK91LROeT5DFB0vPD/Ecommerce-web-application-UI)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Radix UI Documentation](https://www.radix-ui.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
