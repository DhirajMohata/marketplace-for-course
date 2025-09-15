# Buyer Portal Specification

## 🎯 Overview
The buyer portal is the customer-facing marketplace where users browse, preview, purchase, and access courses.

## 🏠 Landing Page Layout

### Header
```
[Logo] [Search Bar..................] [Cart (0)] [Login/Profile]
       [Browse] [Categories ▾] [My Courses] [Wishlist]
```

### Hero Section
- Featured courses carousel
- Search bar with placeholder "What do you want to learn?"
- Quick category buttons (JavaScript, React, Node.js, etc.)

### Main Content Area
```
┌─ Filters (Sidebar) ─┐  ┌─ Course Grid/List ─────────────────────┐
│ □ Categories         │  │ [Sort: Popular ▾] [Grid/List] [12 per] │
│   □ Programming      │  │                                        │
│   □ Web Development  │  │ ┌───────────┐ ┌───────────┐ ┌────────┐ │
│   □ Data Science     │  │ │[Thumbnail]│ │[Thumbnail]│ │[Thumb] │ │
│                      │  │ │Course Title│ │Course Title│ │Course  │ │
│ 💰 Price             │  │ │Instructor │ │Instructor │ │Title   │ │
│   □ Free             │  │ │⭐4.8 (1.2k)│ │⭐4.6 (890)│ │⭐4.9   │ │
│   □ $0-50           │  │ │$49.99     │ │$39.99     │ │$59.99  │ │
│   □ $50-100         │  │ └───────────┘ └───────────┘ └────────┘ │
│                      │  │                                        │
│ 📊 Level             │  │ ┌───────────┐ ┌───────────┐ ┌────────┐ │
│   □ Beginner         │  │ │[More courses in grid format...]      │ │
│   □ Intermediate     │  │ └───────────┘ └───────────┘ └────────┘ │
│   □ Advanced         │  │                                        │
│                      │  │ [Load More] or [Pagination: 1 2 3...] │
│ 🌐 Language          │  └────────────────────────────────────────┘
│   □ English          │
│   □ Spanish          │
│   □ French           │
│                      │
│ ⏱️ Duration          │
│   □ 0-2 hours        │
│   □ 2-6 hours        │
│   □ 6+ hours         │
│                      │
│ ⭐ Rating            │
│   □ 4.5+ stars       │
│   □ 4.0+ stars       │
│   □ 3.5+ stars       │
│                      │
│ 👨‍🏫 Instructor        │
│   □ John Doe (15)    │
│   □ Jane Smith (8)   │
│                      │
│ [Clear All Filters]  │
└─────────────────────┘
```

### Filter Behavior
- **Multi-select checkboxes** for all filter categories
- **Real-time filtering** as user selects options
- **Filter count badges** showing number of courses per filter
- **Clear individual filters** with X buttons
- **Clear all filters** button
- **Sticky sidebar** that scrolls with content
- **Mobile**: Collapsible drawer for filters

## 📚 Course Detail Page

### Layout
```
┌─ Breadcrumb: Home > Programming > JavaScript > Course Name ─┐
│                                                             │
├─ Course Header ────────────────────────────────────────────┤
│ ┌─ Video Preview ─┐  Course Title                          │
│ │                 │  Subtitle description                  │
│ │  ▶️ Play Preview │  ⭐ 4.8 (1,234 ratings) 👥 5,678 students │
│ │                 │  Created by: Instructor Name           │
│ │  [Thumbnail]    │  Last updated: Mar 2024                │
│ └─────────────────┘  🌐 English 📖 Beginner level          │
│                                                             │
│ ┌─ Pricing Card ─────────────────────────────────────────┐ │
│ │ 💰 $49.99                                              │ │
│ │ ┌─ Add to Cart ─┐ ┌─ Buy Now ─┐                        │ │
│ │ │   🛒 Cart     │ │  💳 Buy   │                        │ │
│ │ └───────────────┘ └───────────┘                        │ │
│ │ 💝 Add to Wishlist                                     │ │
│ │ 🎁 30-day money-back guarantee                         │ │
│ │ 📱 Lifetime access                                     │ │
│ │ 📜 Certificate of completion                           │ │
│ └────────────────────────────────────────────────────────┘ │
├─ Course Content Tabs ──────────────────────────────────────┤
│ [Overview] [Curriculum] [Instructor] [Reviews] [Q&A]       │
│                                                             │
├─ Overview Tab ─────────────────────────────────────────────┤
│ What you'll learn:                                          │
│ ✓ Master JavaScript fundamentals                           │
│ ✓ Build real-world projects                                │
│ ✓ Understand async programming                             │
│                                                             │
│ Requirements:                                               │
│ • Basic computer skills                                     │
│ • No prior programming experience needed                   │
│                                                             │
│ Course Description:                                         │
│ [Rich text content with formatting, images, etc.]          │
└─────────────────────────────────────────────────────────────┘
```

### Curriculum Tab
```
┌─ Course Curriculum ──────────────────────────────────────────┐
│ 12 sections • 87 lectures • 15h 30m total length            │
│                                                              │
│ ▼ Section 1: Introduction (3 lectures • 25min)             │
│   ▶️ 1. Welcome to the Course (5:30) [PREVIEW]              │
│   🔒 2. Setting up Development Environment (8:45)           │
│   🔒 3. Course Overview and Roadmap (11:20)                 │
│                                                              │
│ ▼ Section 2: JavaScript Basics (8 lectures • 2h 15min)     │
│   ▶️ 4. Variables and Data Types (12:30) [PREVIEW]          │
│   🔒 5. Functions and Scope (15:45)                         │
│   🔒 6. Control Structures (18:20)                          │
│   ... [more lessons]                                        │
│                                                              │
│ ▶ Section 3: Advanced Concepts (collapsed)                  │
│ ▶ Section 4: Projects (collapsed)                           │
│ ... [more sections]                                         │
└──────────────────────────────────────────────────────────────┘
```

### Instructor Tab
```
┌─ About the Instructor ───────────────────────────────────────┐
│ ┌─ Photo ─┐  John Doe                                        │
│ │         │  Senior Full Stack Developer                     │
│ │ [Avatar]│  ⭐ 4.7 instructor rating                        │
│ │         │  🎓 15 courses                                   │
│ └─────────┘  👥 50,000+ students                             │
│                                                              │
│ Bio: John has 10+ years of experience in web development... │
│                                                              │
│ Other courses by John:                                       │
│ • Advanced React Patterns ($59.99) ⭐ 4.8                   │
│ • Node.js API Development ($49.99) ⭐ 4.6                   │
│ • Full Stack JavaScript ($89.99) ⭐ 4.9                     │
└──────────────────────────────────────────────────────────────┘
```

## 🛒 Shopping Cart

### Cart Sidebar/Page
```
┌─ Shopping Cart (2 items) ────────────────────────────────────┐
│ ┌─ Course Item ──────────────────────────────────────────┐   │
│ │ [Thumb] Complete JavaScript Course                     │   │
│ │         By John Doe                                    │   │
│ │         $49.99                              [Remove X] │   │
│ └────────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌─ Course Item ──────────────────────────────────────────┐   │
│ │ [Thumb] React Mastery                                  │   │
│ │         By Jane Smith                                  │   │
│ │         $39.99                              [Remove X] │   │
│ └────────────────────────────────────────────────────────┘   │
│                                                              │
│ ─────────────────────────────────────────────────────────    │
│ Subtotal: $89.98                                             │
│ Tax: $7.20                                                   │
│ Total: $97.18                                                │
│                                                              │
│ ┌─ Checkout ─────────────────────────────────────────────┐   │
│ │               💳 Proceed to Checkout                   │   │
│ └────────────────────────────────────────────────────────┘   │
│                                                              │
│ 🏷️ Have a coupon? [Enter code...] [Apply]                   │
└──────────────────────────────────────────────────────────────┘
```

## 🎓 My Courses Page

### Layout
```
┌─ My Learning Dashboard ──────────────────────────────────────┐
│ Welcome back, Sarah! Ready to continue learning?            │
│                                                              │
│ [Continue Learning] [Wishlist (5)] [Purchase History]       │
│                                                              │
├─ Recently Accessed ─────────────────────────────────────────┤
│ ┌─ Course ─┐ ┌─ Course ─┐ ┌─ Course ─┐                      │
│ │[Thumb]   │ │[Thumb]   │ │[Thumb]   │                      │
│ │JavaScript│ │React     │ │Node.js   │                      │
│ │████████░░│ │██████░░░░│ │███░░░░░░░│                      │
│ │80% done  │ │60% done  │ │30% done  │                      │
│ │[Continue]│ │[Continue]│ │[Continue]│                      │
│ └──────────┘ └──────────┘ └──────────┘                      │
│                                                              │
├─ All My Courses ────────────────────────────────────────────┤
│ 🔍 [Search my courses...]           [Sort: Recent ▾]        │
│                                                              │
│ ┌─ Course List ─────────────────────────────────────────┐   │
│ │ [Thumbnail] Complete JavaScript Course                │   │
│ │            Progress: ████████░░ 80%                   │   │
│ │            Last accessed: 2 days ago                  │   │
│ │            [Continue Learning] [Certificate] [⭐Rate] │   │
│ └────────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌─ Course List Item ────────────────────────────────────┐   │
│ │ [Thumbnail] React Mastery                             │   │
│ │            Progress: ██████░░░░ 60%                   │   │
│ │            Last accessed: 1 week ago                  │   │
│ │            [Continue Learning] [Download] [⭐Rate]    │   │
│ └────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
```

## 🎬 Course Player

### Layout
```
┌─ Course Player ──────────────────────────────────────────────┐
│ ┌─ Video Player ──────────────────────┐ ┌─ Sidebar ────────┐ │
│ │                                     │ │ Course Content   │ │
│ │            [Video Content]          │ │                  │ │
│ │                                     │ │ ▼ Intro (3/3)    │ │
│ │                                     │ │ ✓ 1. Welcome     │ │
│ │         [Play/Pause Controls]       │ │ ✓ 2. Setup       │ │
│ │         [Progress Bar]              │ │ ▶ 3. Overview ✓  │ │
│ │         [Volume] [Settings] [Full]  │ │                  │ │
│ │                                     │ │ ▼ Basics (2/8)   │ │
│ └─────────────────────────────────────┘ │ ✓ 4. Variables   │ │
│                                         │ ▶ 5. Functions   │ │
│ ┌─ Lesson Info ──────────────────────┐ │ ○ 6. Loops       │ │
│ │ Lesson 5: Functions and Scope      │ │ ○ 7. Objects     │ │
│ │ Duration: 15:45                     │ │ ... [more]       │ │
│ │                                     │ │                  │ │
│ │ [← Previous] [Mark Complete] [Next →] │ │ [Download]       │ │
│ └─────────────────────────────────────┘ │ [Notes]          │ │
│                                         │ [Q&A]            │ │
│ ┌─ Tabs ─────────────────────────────┐ └──────────────────┘ │
│ │ [Overview] [Notes] [Q&A] [Resources] │                    │
│ │                                     │                    │
│ │ Lesson Description:                 │                    │
│ │ In this lesson, we'll explore...    │                    │
│ │                                     │                    │
│ │ Resources:                          │                    │
│ │ 📄 Lesson Notes.pdf                 │                    │
│ │ 💻 Code Examples.zip                │                    │
│ └─────────────────────────────────────┘                    │
└──────────────────────────────────────────────────────────────┘
```

## 📱 Mobile Responsive Design

### Key Mobile Adaptations
- **Hamburger menu** for main navigation
- **Filter drawer** that slides up from bottom
- **Stack video player** above course info on detail page
- **Swipe gestures** for course carousels
- **Touch-friendly buttons** and form elements
- **Collapsible sections** for better space usage

## 🎨 UI/UX Requirements

### Design System
- **Colors**: Primary brand colors with accessibility compliance
- **Typography**: Clear hierarchy with readable fonts
- **Spacing**: Consistent 8px grid system
- **Buttons**: Primary, secondary, ghost variants
- **Cards**: Consistent shadows and border radius
- **Loading states**: Skeleton loaders for better UX

### Accessibility
- **Keyboard navigation** for all interactive elements
- **Screen reader support** with proper ARIA labels
- **Color contrast** meeting WCAG AA standards
- **Focus indicators** for keyboard users
- **Alternative text** for all images

### Performance
- **Image optimization** with next/image
- **Lazy loading** for course thumbnails
- **Video streaming** with adaptive bitrate
- **Code splitting** for faster initial load
- **Caching** for frequently accessed data

This specification provides a comprehensive foundation for building the buyer portal with excellent user experience and modern web standards.
