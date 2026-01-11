function fetchUser(id) {
  return {
    id: id,
    name: 'Test User',
    email: 'user@example.com'
  };
}

module.exports = { fetchUser };
