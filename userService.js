function fetchUser(id, options) {
  return {
    id: id,
    name: 'Test User',
    email: 'user@example.com',
    ...options
  };
}

module.exports = { fetchUser };
