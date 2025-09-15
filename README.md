# Course Marketplace with Medusa v2

A complete course marketplace built with Medusa v2, featuring separate buyer and seller portals.

## 🏗️ Architecture Overview

### Backend (Medusa v2)
- **Location**: `backend/my-medusa-store/`
- **Database**: PostgreSQL (Docker)
- **Cache**: Redis (Docker) 
- **Custom Module**: `courses` module with entities for Course, CourseSection, CourseLesson, Enrollment

### Frontend Structure (Planned)
```
/
├── buyer-portal/          # Customer-facing marketplace
├── seller-portal/         # Instructor/course creator dashboard  
├── backend/              # Medusa v2 API server
└── shared/               # Shared components/utilities
```

## 🚀 Current Backend Status

### ✅ Completed Features

1. **Medusa v2 Backend Setup**
   - Custom `courses` module with full CRUD operations
   - Database migrations completed
   - Docker services (PostgreSQL, Redis)

2. **Core Entities**
   - `Course`: Main course information
   - `CourseSection`: Course sections/chapters
   - `CourseLesson`: Individual lessons
   - `Enrollment`: Student-course relationships

3. **API Endpoints**

#### Store API (Buyer Portal)
```bash
# List courses with search
GET /store/courses?q=javascript
Headers: x-publishable-api-key: pk_ee55f92ae02c8d52cf1ccff5ef0d8d6692bf68c4b9ab723b56d3ba5b44edc89e

# Get course details
GET /store/courses/:id

# Get user enrollments (My Courses)
GET /store/me/enrollments?customer_id=cust_123

# Instant checkout (simulated purchase)
POST /store/checkout/instant
{
  "customer_id": "cust_123",
  "course_ids": ["course_1", "course_2"]
}
```

#### Seller API (Instructor Portal)
```bash
# List instructor courses
GET /seller/courses?instructor_id=instructor_1

# Create new course
POST /seller/courses
{
  "title": "Complete JavaScript Course",
  "subtitle": "From Beginner to Advanced", 
  "slug": "complete-javascript-course",
  "description": "Learn JavaScript from scratch",
  "language": "English",
  "level": "Beginner",
  "status": "published",
  "instructor_id": "instructor_1"
}

# Update course
PUT /seller/courses/:id

# Delete course  
DELETE /seller/courses/:id

# Seller dashboard metrics
GET /seller/dashboard?instructor_id=instructor_1
```

## 🎯 Buyer Portal Features (To Build)

### Landing Page
- Course catalog with grid/list view
- **Left sidebar filters**:
  - Categories (multi-select)
  - Price range
  - Level (Beginner/Intermediate/Advanced)  
  - Language
  - Duration
  - Rating
  - Instructor
- Search bar with auto-complete
- Sort options (Popular, Newest, Price, Rating)

### Course Detail Page
- Course title, subtitle, rating, student count
- **Preview video player**
- Course description and learning outcomes
- **Curriculum outline** with previewable lessons marked
- Instructor profile
- Reviews and ratings
- **Add to Cart** and **Buy Now** buttons

### Shopping Experience
- Cart functionality
- **One-click purchase** (no payments for MVP)
- Order confirmation

### My Courses
- List of purchased courses
- **Progress tracking** (future feature)
- **Continue learning** shortcuts
- Course completion certificates (future)

### Course Player (Demo)
- Video player for course content
- Course navigation sidebar
- Lesson notes and resources
- Progress saving

## 🏪 Seller Portal Features (To Build)

### Dashboard
- **KPI widgets**: Total revenue, students, courses, ratings
- **Charts**: Sales over time, course performance
- **Recent activity**: New enrollments, reviews, earnings
- **Quick actions**: Create course, view analytics

### Course Management
- **Course list** with status indicators (Draft/Published)
- **Bulk actions**: Publish, unpublish, delete
- **Search and filters** for own courses

### Course Creation Wizard
**Step 1: Basic Information**
- Title, subtitle, description
- Course category selection
- Target audience and prerequisites
- Learning outcomes

**Step 2: Course Structure**  
- Add sections and lessons
- **Drag-and-drop reordering**
- Lesson types: Video, Article, Quiz
- Mark lessons as previewable

**Step 3: Media & Content**
- **Upload course thumbnail**
- **Upload promo video**
- **Upload lesson videos/materials**
- Content management

**Step 4: Pricing & Settings**
- Set course price or mark as free
- Course language and level
- Publication settings

**Step 5: SEO & Marketing**
- SEO title and description
- Course tags for discovery
- Marketing description

### Analytics & Reports
- **Course performance metrics**
- **Student engagement analytics** 
- **Revenue reports**
- **Export data** to CSV/PDF

### Content Management
- **Video upload and processing**
- **File management** for course materials
- **Lesson editing** interface
- **Course preview** functionality

## 🔧 Development Scripts

```bash
# Backend (in backend/my-medusa-store/)
yarn dev                 # Start development server
yarn create:pk          # Generate publishable API key  
yarn seed:courses       # Seed demo courses
yarn build              # Build for production
yarn db:migrate         # Run database migrations

# Database
docker compose up -d    # Start PostgreSQL and Redis
```

## 🔐 Authentication & Authorization

### API Keys
- **Publishable Key**: `pk_ee55f92ae02c8d52cf1ccff5ef0d8d6692bf68c4b9ab723b56d3ba5b44edc89e`
- Required header: `x-publishable-api-key` for store endpoints

### User Roles (Planned)
- **Customer**: Browse and purchase courses
- **Instructor**: Create and manage courses  
- **Admin**: Platform management and oversight

## 📱 Frontend Tech Stack (Recommended)

### Buyer Portal
- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand or Redux Toolkit
- **Video Player**: Video.js or Plyr
- **Forms**: React Hook Form + Zod validation

### Seller Portal  
- **Framework**: Next.js 14 with App Router
- **UI Library**: shadcn/ui or Ant Design
- **Charts**: Recharts or Chart.js
- **File Upload**: Uppy or React Dropzone
- **Rich Text**: Tiptap or Quill

### Shared Dependencies
- **HTTP Client**: TanStack Query + Axios
- **Authentication**: NextAuth.js
- **Icons**: Lucide React or Heroicons
- **Notifications**: React Hot Toast

## 🚀 Next Steps

1. **Frontend Setup**
   - Initialize buyer portal (Next.js)
   - Initialize seller portal (Next.js)
   - Set up shared component library

2. **Buyer Portal Development**
   - Course catalog with filtering
   - Course detail pages
   - Cart and checkout flow
   - My Courses section

3. **Seller Portal Development**  
   - Dashboard with analytics
   - Course creation wizard
   - Course management interface
   - File upload system

4. **Integration**
   - Connect frontends to Medusa API
   - Implement authentication
   - Add real payment processing
   - Set up media storage (S3)

5. **Advanced Features**
   - Search with Meilisearch
   - Real-time notifications
   - Course progress tracking
   - Review and rating system

## 📁 Project Structure

```
marketplace-for-course/
├── README.md
├── docker-compose.yml           # Database services
├── backend/
│   └── my-medusa-store/         # Medusa v2 backend
│       ├── src/
│       │   ├── api/             # API routes
│       │   │   ├── store/       # Buyer endpoints
│       │   │   └── seller/      # Seller endpoints  
│       │   ├── modules/
│       │   │   └── courses/     # Custom courses module
│       │   └── scripts/         # Utility scripts
│       ├── medusa-config.ts     # Medusa configuration
│       └── package.json
├── buyer-portal/                # Customer marketplace (Next.js)
└── seller-portal/               # Instructor dashboard (Next.js)
```

The backend foundation is complete and ready for frontend development!
