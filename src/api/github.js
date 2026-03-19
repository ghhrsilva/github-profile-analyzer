export const fetchUser = async (username) => {
  const response = await fetch(`https://api.github.com/users/${username}`);
  if (!response.ok) {
    throw new Error('User not found or API limits exceeded');
  }
  return response.json();
};

export const fetchRepos = async (username) => {
  const response = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
  if (!response.ok) {
    throw new Error('Could not fetch repositories');
  }
  return response.json();
};
