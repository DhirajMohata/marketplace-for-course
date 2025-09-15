export default async function globalTeardown() {
    console.log("🧹 Cleaning up global test environment...")

    // Clean up any global resources
    // For example, close database connections, stop test servers, etc.

    console.log("✅ Global test teardown complete")
}
