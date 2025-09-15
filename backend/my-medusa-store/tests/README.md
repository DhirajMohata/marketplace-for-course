# Testing Documentation

This directory contains comprehensive tests for the Course Marketplace built with Medusa.js v2.

## Test Structure

```
tests/
├── unit/           # Unit tests for individual functions/modules
├── integration/    # Integration tests for API endpoints and flows
├── e2e/           # End-to-end tests for complete user journeys
├── helpers/       # Test utilities and setup helpers
├── fixtures/      # Test data and mocks
└── setup.ts       # Global test configuration
```

## Test Types

### 1. Unit Tests (`tests/unit/`)
- Test individual functions and modules in isolation
- Mock external dependencies
- Fast execution
- High code coverage

**Examples:**
- `auth-middleware.test.ts` - Authentication middleware functions
- `course-service.test.ts` - Course business logic
- `enrollment-logic.test.ts` - Enrollment validation

### 2. Integration Tests (`tests/integration/`)
- Test API endpoints with real database
- Test authentication flows
- Test course management workflows
- Test user interactions

**Examples:**
- `auth.test.ts` - Complete authentication flow (register → login → access)
- `course-flow.test.ts` - Course creation, management, and purchase flows

### 3. End-to-End Tests (`tests/e2e/`)
- Test complete user journeys across the entire system
- Test real HTTP requests against running server
- Test cross-role interactions
- Performance and load testing

**Examples:**
- `marketplace-flow.test.ts` - Complete instructor and customer journeys

## Running Tests

### Prerequisites
1. **Database**: PostgreSQL running (Docker container)
2. **Redis**: Redis running (optional for basic tests)
3. **Environment**: Test environment variables configured

### Commands

```bash
# Run all tests
yarn test

# Run specific test types
yarn test:unit           # Unit tests only
yarn test:integration    # Integration tests only
yarn test:e2e           # End-to-end tests only

# Run specific test files
yarn test:auth          # Authentication tests
yarn test:course-flow   # Course management flow tests

# Development
yarn test:watch         # Watch mode for development
yarn test:coverage      # Generate coverage report
```

## Test Scenarios Covered

### 🔐 Authentication & Authorization
- [x] Customer registration and login
- [x] Instructor registration and login (auto-approved)
- [x] JWT token generation and validation
- [x] Protected route access control
- [x] Cross-role access prevention
- [x] Invalid credentials handling

### 📚 Course Management
- [x] Instructor course creation
- [x] Course listing and filtering
- [x] Course updates and deletion
- [x] Course ownership validation
- [x] Search functionality

### 🛒 Purchase Flow
- [x] Course browsing (unauthenticated)
- [x] Course detail viewing
- [x] Instant checkout (no payment gateway)
- [x] Enrollment creation
- [x] Customer enrollment tracking

### 👥 User Journeys
- [x] **Complete Instructor Journey:**
  1. Register → Login → Create Course → View Analytics
- [x] **Complete Customer Journey:**
  1. Register → Login → Browse → Purchase → Access
- [x] **Error Scenarios:**
  1. Unauthorized access attempts
  2. Invalid data handling
  3. Duplicate registrations

### 🔒 Security & Access Control
- [x] Middleware authentication
- [x] Role-based access control
- [x] Resource ownership validation
- [x] Token expiration handling

## Test Configuration

### Environment Variables
Tests use a separate test database and configuration:

```bash
NODE_ENV=test
DATABASE_URL=postgres://postgres:postgres@localhost:5432/medusa_test
JWT_SECRET=test_secret_key_for_testing_only
```

### Jest Configuration
- **Timeout**: 30 seconds for integration tests
- **Coverage**: Collects from `src/**/*.ts`
- **Setup**: Global setup and teardown for database
- **Mocking**: External services mocked appropriately

## Test Helpers

### `TestSetup` Class
Provides utilities for creating test data:

```typescript
const testSetup = new TestSetup(container)

// Create test users
const customer = await testSetup.createTestCustomer()
const instructor = await testSetup.createTestInstructor()

// Create test courses
const course = await testSetup.createTestCourse(instructor.id)
```

### Helper Functions
- `makeAuthHeaders(token)` - Create authenticated request headers
- `makeStoreHeaders(publishableKey)` - Create storefront request headers

## Best Practices

### 1. Test Isolation
- Each test is independent
- Database cleanup between tests
- No shared state between tests

### 2. Realistic Test Data
- Use meaningful test data
- Test edge cases and error conditions
- Include both valid and invalid scenarios

### 3. Performance Considerations
- Tests should complete within 30 seconds
- Use appropriate test database
- Mock external services

### 4. Maintainability
- Clear test descriptions
- DRY principle with helper functions
- Regular test review and updates

## Debugging Tests

### Common Issues

1. **Database Connection**: Ensure PostgreSQL is running
2. **Port Conflicts**: Check if Medusa server is already running
3. **Environment Variables**: Verify test configuration
4. **Token Issues**: Check JWT secret configuration

### Debug Commands

```bash
# Verbose test output
yarn test --verbose

# Run single test file
yarn test tests/unit/auth-middleware.test.ts

# Debug specific test
yarn test --testNamePattern="should authenticate valid customer"
```

## Coverage Goals

- **Unit Tests**: 90%+ code coverage
- **Integration Tests**: 80%+ API endpoint coverage
- **E2E Tests**: 100% critical user journey coverage

## Future Enhancements

- [ ] Performance benchmarking tests
- [ ] Load testing for concurrent users
- [ ] Visual regression tests for admin UI
- [ ] API contract testing
- [ ] Security penetration testing
- [ ] Mobile app testing (when implemented)
