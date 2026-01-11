const { fetchUser } = require('./userService');

describe('userService', () => {
  test('fetches user by id', () => {
    const user = fetchUser(123);
    expect(user.id).toBe(123);
    expect(user.name).toBe('Test User');
  });

  test('fetches different user', () => {
    const user = fetchUser(456);
    expect(user.id).toBe(456);
  });

  test('returns user object', () => {
    const user = fetchUser(789);
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('name');
  });
});
