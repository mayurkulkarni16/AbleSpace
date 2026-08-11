// Runs before each e2e test file loads, so PrismaClient connects to the
// isolated test database instead of the local dev database.
process.env.DATABASE_URL =
  process.env.TEST_DATABASE_URL ??
  'postgresql://postgres:admin@localhost:5432/ablespace_test?schema=public';
process.env.JWT_SECRET = 'e2e-test-secret';
