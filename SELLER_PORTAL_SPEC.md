# Seller Portal Specification

## 🎯 Overview
The seller portal is the instructor-facing dashboard where course creators manage their courses, track sales, and analyze performance.

## 🏠 Dashboard Layout

### Header
```
[Seller Portal Logo] [Instructor: John Doe ▾] [Notifications 🔔] [Help] [Logout]
```

### Sidebar Navigation
```
┌─ Navigation ──────────┐
│ 🏠 Dashboard         │
│ 📚 My Courses        │
│ ➕ Create Course     │
│ 📊 Analytics         │
│ 💰 Earnings          │
│ 👥 Students          │
│ 📧 Messages          │
│ ⚙️ Settings          │
│ ❓ Help & Support    │
└──────────────────────┘
```

### Main Dashboard
```
┌─ Quick Stats ───────────────────────────────────────────────┐
│ ┌─ Revenue ────┐ ┌─ Students ───┐ ┌─ Courses ───┐ ┌─ Rating ─┐ │
│ │ 💰 $12,450   │ │ 👥 1,234     │ │ 📚 15       │ │ ⭐ 4.8   │ │
│ │ +15% this mo │ │ +45 this mo  │ │ 3 published │ │ (456 rev)│ │
│ └──────────────┘ └──────────────┘ └─────────────┘ └──────────┘ │
└─────────────────────────────────────────────────────────────────┘

┌─ Charts Section ────────────────────────────────────────────────┐
│ ┌─ Revenue Chart ──────────────────┐ ┌─ Student Enrollments ──┐ │
│ │ Monthly Revenue                  │ │ New Students per Month │ │
│ │                                  │ │                        │ │
│ │ [Line/Bar Chart Showing Revenue] │ │ [Chart showing growth] │ │
│ │                                  │ │                        │ │
│ └──────────────────────────────────┘ └────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘

┌─ Recent Activity ──────────────────────────────────────────────┐
│ 📝 Course "JavaScript Mastery" received new review (⭐⭐⭐⭐⭐)  │
│ 💰 Payout of $450 processed for March                         │
│ 👥 25 new students enrolled this week                          │
│ 📚 Course "React Basics" reached 1000 students milestone      │
│ [See All Activity →]                                           │
└────────────────────────────────────────────────────────────────┘

┌─ Top Performing Courses ───────────────────────────────────────┐
│ 1. Complete JavaScript Course    👥 1,234   ⭐ 4.8   💰 $6,170 │
│ 2. React Mastery                👥 890     ⭐ 4.7   💰 $3,560  │
│ 3. Node.js Backend Dev          👥 567     ⭐ 4.9   💰 $2,835  │
│ [View All Courses →]                                           │
└────────────────────────────────────────────────────────────────┘
```

## 📚 My Courses Page

### Course Management Interface
```
┌─ My Courses ────────────────────────────────────────────────────┐
│ ┌─ Actions ──────────────────────────────────────────────────┐  │
│ │ [➕ Create New Course] [📥 Import] [📤 Export] [🔄 Sync] │  │
│ └────────────────────────────────────────────────────────────┘  │
│                                                                 │
│ 🔍 [Search courses...] [Filter: All ▾] [Sort: Recent ▾]        │
│                                                                 │
│ ┌─ Course List ──────────────────────────────────────────────┐  │
│ │ ┌─ Course Item ──────────────────────────────────────────┐ │  │
│ │ │ [Thumbnail] Complete JavaScript Course              │ │  │
│ │ │            📊 Published • 1,234 students • ⭐ 4.8   │ │  │
│ │ │            💰 $49.99 • 📅 Last updated: 2 days ago  │ │  │
│ │ │            [✏️ Edit] [📊 Analytics] [⚙️ Settings]   │ │  │
│ │ │            [👁️ Preview] [📤 Promote]                │ │  │
│ │ └─────────────────────────────────────────────────────┘ │  │
│ │                                                         │  │
│ │ ┌─ Course Item ──────────────────────────────────────────┐ │  │
│ │ │ [Thumbnail] React Mastery                           │ │  │
│ │ │            📝 Draft • 0 students • No rating        │ │  │
│ │ │            💰 $39.99 • 📅 Created: 1 week ago       │ │  │
│ │ │            [✏️ Edit] [🚀 Publish] [🗑️ Delete]      │ │  │
│ │ │            [👁️ Preview] [📋 Checklist]             │ │  │
│ │ └─────────────────────────────────────────────────────┘ │  │
│ └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│ [Load More] or [Pagination: 1 2 3...]                          │
└─────────────────────────────────────────────────────────────────┘
```

### Course Status Indicators
- 🟢 **Published**: Live and available for purchase
- 🟡 **Draft**: Being created, not visible to students  
- 🔴 **Under Review**: Submitted for platform approval
- ⚪ **Archived**: No longer accepting new students
- 🔵 **Private**: Only accessible via direct link

## ➕ Course Creation Wizard

### Step 1: Basic Information
```
┌─ Create New Course - Step 1 of 6 ──────────────────────────────┐
│ Progress: ████░░░░░░░░░░░░░░░░░░ 17%                           │
│                                                                │
│ Basic Information                                              │
│ ─────────────────                                             │
│                                                                │
│ Course Title *                                                 │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ Complete JavaScript Course from Beginner to Advanced   │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                │
│ Course Subtitle                                                │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ Master modern JavaScript with hands-on projects        │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                │
│ Course Description *                                           │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ [Rich Text Editor]                                      │   │
│ │                                                         │   │
│ │ Learn JavaScript from scratch with this comprehensive  │   │
│ │ course that covers everything from basic syntax to     │   │
│ │ advanced concepts like async programming...             │   │
│ │                                                         │   │
│ │ [B] [I] [U] [Link] [Image] [Video] [Code]              │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                │
│ Primary Category *                                             │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ Programming > Web Development > JavaScript         ▾   │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                │
│ Course Language *        Course Level *                       │
│ ┌─────────────────┐      ┌─────────────────────────────────┐  │
│ │ English    ▾    │      │ Beginner               ▾        │  │
│ └─────────────────┘      └─────────────────────────────────┘  │
│                                                                │
│ ┌─ Learning Outcomes ──────────────────────────────────────┐  │
│ │ What will students learn? (Add at least 3 outcomes)     │  │
│ │                                                          │  │
│ │ 1. ┌─────────────────────────────────────────────────┐  │  │
│ │    │ Master JavaScript fundamentals and syntax       │  │  │
│ │    └─────────────────────────────────────────────────┘  │  │
│ │                                                          │  │
│ │ 2. ┌─────────────────────────────────────────────────┐  │  │
│ │    │ Build real-world projects and applications      │  │  │
│ │    └─────────────────────────────────────────────────┘  │  │
│ │                                                          │  │
│ │ 3. ┌─────────────────────────────────────────────────┐  │  │
│ │    │ Understand modern ES6+ features                 │  │  │
│ │    └─────────────────────────────────────────────────┘  │  │
│ │                                                          │  │
│ │ [+ Add Learning Outcome]                                 │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ [Cancel] [Save as Draft] [Continue →]                         │
└────────────────────────────────────────────────────────────────┘
```

### Step 2: Course Structure
```
┌─ Create New Course - Step 2 of 6 ──────────────────────────────┐
│ Progress: ████████░░░░░░░░░░░░ 33%                             │
│                                                                │
│ Course Structure                                               │
│ ─────────────────                                             │
│                                                                │
│ ┌─ Course Curriculum ──────────────────────────────────────┐  │
│ │                                      [+ Add Section]     │  │
│ │                                                          │  │
│ │ ▼ Section 1: Introduction                    [⋮] [🗑️]    │  │
│ │   ┌─ Section Settings ─────────────────────────────────┐ │  │
│ │   │ Title: Introduction to JavaScript                 │ │  │
│ │   │ Description: Get started with the basics          │ │  │
│ │   └───────────────────────────────────────────────────┘ │  │
│ │                                                          │  │
│ │   📹 Lesson 1: Welcome & Course Overview    [⋮] [🗑️]   │  │
│ │   ┌─ Lesson Details ───────────────────────────────────┐ │  │
│ │   │ Type: Video • Duration: 5:30 • Previewable ☑️     │ │  │
│ │   │ [📁 Upload Video] [📝 Add Description]             │ │  │
│ │   └───────────────────────────────────────────────────┘ │  │
│ │                                                          │  │
│ │   📹 Lesson 2: Setting Up Environment       [⋮] [🗑️]   │  │
│ │   📖 Lesson 3: Your First JavaScript Code   [⋮] [🗑️]   │  │
│ │                                                          │  │
│ │   [+ Add Lesson]                                         │  │
│ │                                                          │  │
│ │ ▶ Section 2: JavaScript Fundamentals        [⋮] [🗑️]    │  │
│ │   [+ Add Lesson]                                         │  │
│ │                                                          │  │
│ │ [+ Add Section]                                          │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ 📊 Course Stats: 2 sections • 3 lessons • ~15 min total      │
│                                                                │
│ [← Back] [Save as Draft] [Continue →]                         │
└────────────────────────────────────────────────────────────────┘
```

### Step 3: Media & Content
```
┌─ Create New Course - Step 3 of 6 ──────────────────────────────┐
│ Progress: ████████████░░░░░░░░ 50%                             │
│                                                                │
│ Media & Content                                                │
│ ─────────────────                                             │
│                                                                │
│ Course Thumbnail *                                             │
│ ┌─ Upload Area ────────────────────────────────────────────┐  │
│ │ ┌─ Preview ──┐                                          │  │
│ │ │            │  📷 Course Thumbnail                     │  │
│ │ │[Thumbnail] │  • Recommended: 1280x720 (16:9 ratio)    │  │
│ │ │            │  • Max file size: 5MB                    │  │
│ │ └────────────┘  • Formats: JPG, PNG                     │  │
│ │                                                          │  │
│ │ [📁 Upload Image] [🎨 Use AI Generator] [📚 Browse Stock] │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ Course Promo Video                                             │
│ ┌─ Upload Area ────────────────────────────────────────────┐  │
│ │ ┌─ Preview ──┐                                          │  │
│ │ │     ▶️      │  🎬 Course Promo Video                   │  │
│ │ │[Video Prev]│  • Recommended: 30-60 seconds            │  │
│ │ │            │  • Max file size: 100MB                  │  │
│ │ └────────────┘  • Formats: MP4, MOV                     │  │
│ │                                                          │  │
│ │ [📁 Upload Video] [🎥 Record Webcam] [⏭️ Skip for Now]   │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ Course Introduction Video *                                    │
│ ┌─ Upload Area ────────────────────────────────────────────┐  │
│ │ First lesson video (Introduction)                       │  │
│ │ [📁 Upload Video] [Status: Processing...] [✅ Ready]     │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ Additional Resources                                           │
│ ┌─ File Manager ───────────────────────────────────────────┐  │
│ │ 📄 Course Syllabus.pdf                        [🗑️] [↓]  │  │
│ │ 💻 Starter Code.zip                           [🗑️] [↓]  │  │
│ │ 📋 Cheat Sheet.pdf                            [🗑️] [↓]  │  │
│ │                                                          │  │
│ │ [📁 Upload Files] [📝 Add External Link]                 │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ [← Back] [Save as Draft] [Continue →]                         │
└────────────────────────────────────────────────────────────────┘
```

### Step 4: Pricing & Settings
```
┌─ Create New Course - Step 4 of 6 ──────────────────────────────┐
│ Progress: ████████████████░░░░ 67%                             │
│                                                                │
│ Pricing & Settings                                             │
│ ─────────────────                                             │
│                                                                │
│ Course Pricing *                                               │
│ ┌─ Pricing Options ────────────────────────────────────────┐  │
│ │ ○ Free Course                                            │  │
│ │ ● Paid Course                                            │  │
│ │                                                          │  │
│ │   Base Price: $ ┌──────┐  Compare at Price: $ ┌──────┐  │  │
│ │                 │ 49.99│                      │ 69.99│  │  │
│ │                 └──────┘                      └──────┘  │  │
│ │                                                          │  │
│ │   💰 You'll earn: $34.99 (70% after platform fee)       │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ Course Access                                                  │
│ ┌─ Access Settings ────────────────────────────────────────┐  │
│ │ ☑️ Lifetime access                                       │  │
│ │ ☑️ Mobile and desktop access                             │  │
│ │ ☑️ Certificate of completion                             │  │
│ │ ☑️ 30-day money-back guarantee                           │  │
│ │ ☑️ Downloadable resources                                │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ Course Visibility                                              │
│ ┌─ Visibility Options ─────────────────────────────────────┐  │
│ │ ○ Public - Anyone can find and enroll                   │  │
│ │ ● Draft - Only visible to you (can preview)             │  │
│ │ ○ Private - Only accessible via direct link             │  │
│ │ ○ Password Protected - Requires enrollment key          │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ Prerequisites                                                  │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ Basic computer skills                                   │   │
│ │ No prior programming experience required                │   │
│ │ [+ Add Prerequisite]                                    │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                │
│ [← Back] [Save as Draft] [Continue →]                         │
└────────────────────────────────────────────────────────────────┘
```

### Step 5: SEO & Marketing
```
┌─ Create New Course - Step 5 of 6 ──────────────────────────────┐
│ Progress: ████████████████████░░ 83%                           │
│                                                                │
│ SEO & Marketing                                                │
│ ─────────────────                                             │
│                                                                │
│ Search Engine Optimization                                     │
│ ┌─ SEO Settings ───────────────────────────────────────────┐  │
│ │ SEO Title (60 chars max)                                 │  │
│ │ ┌───────────────────────────────────────────────────────┐ │  │
│ │ │ Complete JavaScript Course - Learn JS from Scratch   │ │  │
│ │ └───────────────────────────────────────────────────────┘ │  │
│ │ 53/60 characters                                         │  │
│ │                                                          │  │
│ │ Meta Description (160 chars max)                        │  │
│ │ ┌───────────────────────────────────────────────────────┐ │  │
│ │ │ Master JavaScript with hands-on projects. Perfect    │ │  │
│ │ │ for beginners. Learn modern ES6+, async programming  │ │  │
│ │ │ and build real applications.                          │ │  │
│ │ └───────────────────────────────────────────────────────┘ │  │
│ │ 142/160 characters                                       │  │
│ │                                                          │  │
│ │ URL Slug                                                 │  │
│ │ ┌───────────────────────────────────────────────────────┐ │  │
│ │ │ complete-javascript-course-beginner-advanced          │ │  │
│ │ └───────────────────────────────────────────────────────┘ │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ Course Tags (for discovery)                                   │
│ ┌─ Tags Input ─────────────────────────────────────────────┐  │
│ │ [javascript] [programming] [web-development] [beginner]  │  │
│ │ [es6] [projects] [×]                                     │  │
│ │                                                          │  │
│ │ Add tags: ┌─────────────────────────────────────────┐   │  │
│ │           │ frontend                                │   │  │
│ │           └─────────────────────────────────────────┘   │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ Marketing Options                                              │
│ ┌─ Promotional Settings ───────────────────────────────────┐  │
│ │ ☑️ Allow promotional emails about this course           │  │
│ │ ☑️ Include in course recommendations                     │  │
│ │ ☑️ Feature on instructor profile                         │  │
│ │ □ Apply for featured course consideration               │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ [← Back] [Save as Draft] [Continue →]                         │
└────────────────────────────────────────────────────────────────┘
```

### Step 6: Review & Publish
```
┌─ Create New Course - Step 6 of 6 ──────────────────────────────┐
│ Progress: ████████████████████████ 100%                       │
│                                                                │
│ Review & Publish                                               │
│ ─────────────────                                             │
│                                                                │
│ ┌─ Course Preview ─────────────────────────────────────────┐  │
│ │ ┌─ Thumbnail ─┐  Complete JavaScript Course              │  │
│ │ │             │  From Beginner to Advanced               │  │
│ │ │  [Preview]  │  By: John Doe                            │  │
│ │ │             │  💰 $49.99 • 🕒 15h 30m • 📚 87 lessons  │  │
│ │ └─────────────┘  ⭐ New Course                            │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ ┌─ Publishing Checklist ──────────────────────────────────┐   │
│ │ ✅ Course title and description                          │   │
│ │ ✅ Course thumbnail uploaded                             │   │
│ │ ✅ At least 5 lessons created                           │   │
│ │ ✅ Course introduction video                             │   │
│ │ ✅ Pricing information set                               │   │
│ │ ✅ Course category selected                              │   │
│ │ ⚠️  Course promo video (recommended)                     │   │
│ │ ⚠️  At least 3 learning outcomes                        │   │
│ └──────────────────────────────────────────────────────────┘   │
│                                                                │
│ Publishing Options                                             │
│ ┌─ Publish Settings ───────────────────────────────────────┐  │
│ │ ● Publish immediately                                    │  │
│ │ ○ Save as draft (publish later)                         │  │
│ │ ○ Schedule publication                                   │  │
│ │   📅 [Select Date/Time]                                  │  │
│ │                                                          │  │
│ │ ☑️ Notify my existing students                           │  │
│ │ ☑️ Share on social media                                 │  │
│ │ ☑️ Send to course review queue                           │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                │
│ ⚠️  Note: Once published, some changes may require review      │
│                                                                │
│ [← Back] [Save as Draft] [🚀 Publish Course]                  │
└────────────────────────────────────────────────────────────────┘
```

## 📊 Analytics Dashboard

### Course Performance
```
┌─ Analytics Dashboard ──────────────────────────────────────────┐
│ Course: Complete JavaScript Course                             │
│ Date Range: [Last 30 days ▾] [📅 Custom Range]                │
│                                                                │
│ ┌─ Key Metrics ─────────────────────────────────────────────┐ │
│ │ 👥 Total Students: 1,234 (+45 this month)                │ │
│ │ 💰 Total Revenue: $6,170 (+$2,205 this month)            │ │
│ │ ⭐ Average Rating: 4.8/5 (156 reviews)                   │ │
│ │ 📈 Completion Rate: 67% (↑ 5% from last month)           │ │
│ └───────────────────────────────────────────────────────────┘ │
│                                                                │
│ ┌─ Enrollment Chart ────────────────────────────────────────┐ │
│ │ Daily Enrollments (Last 30 Days)                         │ │
│ │                                                          │ │
│ │ [Line Chart showing daily enrollment trends]             │ │
│ │                                                          │ │
│ └──────────────────────────────────────────────────────────┘ │
│                                                                │
│ ┌─ Student Engagement ──────────────────────────────────────┐ │
│ │ Lesson Completion Rates                                  │ │
│ │                                                          │ │
│ │ Section 1: Introduction          ████████████████ 95%   │ │
│ │ Section 2: JavaScript Basics     ██████████████░ 87%    │ │
│ │ Section 3: Advanced Concepts     ███████████░░░░ 73%    │ │
│ │ Section 4: Projects              ████████░░░░░░░ 62%    │ │
│ │                                                          │ │
│ │ Drop-off points: Lesson 15 (Advanced Functions)         │ │
│ └──────────────────────────────────────────────────────────┘ │
│                                                                │
│ ┌─ Revenue Breakdown ───────────────────────────────────────┐ │
│ │ This Month: $2,205                                       │ │
│ │                                                          │ │
│ │ Course Sales: $1,980 (45 enrollments × $49.99)          │ │
│ │ Platform Fee: -$594 (30%)                                │ │
│ │ Processing Fee: -$39 (2%)                                │ │
│ │ Net Earnings: $1,347                                     │ │
│ │                                                          │ │
│ │ [💰 Request Payout] [📊 Detailed Report]                 │ │
│ └──────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────┘
```

## ⚙️ Settings & Profile

### Instructor Profile Management
```
┌─ Instructor Profile ───────────────────────────────────────────┐
│ ┌─ Profile Photo ─┐  John Doe                                  │
│ │                 │  Senior Full Stack Developer               │
│ │   [Photo]       │  📍 San Francisco, CA                     │
│ │                 │  🔗 johndoe.dev                            │
│ │ [Change Photo]  │  ⭐ 4.8 instructor rating                  │
│ └─────────────────┘                                            │
│                                                                │
│ Bio & Description                                              │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ [Rich Text Editor]                                      │   │
│ │                                                         │   │
│ │ I'm a passionate educator with 10+ years of experience │   │
│ │ in web development. I've helped thousands of students   │   │
│ │ learn programming through practical, project-based...   │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                │
│ Social Links                                                   │
│ 🌐 Website: ┌──────────────────────────────────────────────┐  │
│            │ https://johndoe.dev                         │  │
│            └──────────────────────────────────────────────┘  │
│                                                                │
│ 🐦 Twitter: ┌──────────────────────────────────────────────┐  │
│            │ https://twitter.com/johndoe                 │  │
│            └──────────────────────────────────────────────┘  │
│                                                                │
│ 💼 LinkedIn: ┌─────────────────────────────────────────────┐  │
│             │ https://linkedin.com/in/johndoe            │  │
│             └─────────────────────────────────────────────┘  │
│                                                                │
│ [Save Changes] [Preview Public Profile]                       │
└────────────────────────────────────────────────────────────────┘
```

This comprehensive seller portal specification provides instructors with powerful tools to create, manage, and optimize their courses while tracking their success through detailed analytics.
