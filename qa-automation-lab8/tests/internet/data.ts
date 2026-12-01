import { faker } from '@faker-js/faker';

// Облікові дані, які стенд The Internet публікує на сторінці /login
export const VALID_USER = {
  username: 'tomsmith',
  password: 'SuperSecretPassword!',
} as const;

export interface Credentials {
  username: string;
  password: string;
}

export function makeCredentials(overrides: Partial<Credentials> = {}): Credentials {
  return {
    username: faker.internet.username().toLowerCase(),
    password: faker.internet.password({ length: 12 }),
    ...overrides,
  };
}
