import { faker } from '@faker-js/faker';
import type { TestUser } from '../../types/user.types';

/**
 * Builds a unique synthetic user for negative login or non-production test data flows.
 */
export function buildTestUser(overrides: Partial<TestUser> = {}): TestUser {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const studentId = faker.string.numeric({ length: 10 });
  const email = faker.internet.email({ firstName, lastName }).toLowerCase();

  return {
    username: email,
    email,
    password: faker.internet.password({ length: 14, memorable: false }),
    fullName: `${firstName} ${lastName}`,
    studentId,
    role: 'student',
    ...overrides,
  };
}
