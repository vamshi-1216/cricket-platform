export function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'Email is required';
  if (!regex.test(email)) return 'Enter a valid email address';
  return '';
}

export function validatePassword(password) {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  if (!/\d/.test(password)) return 'Password must include at least one number';
  return '';
}

export function validateFullName(fullName) {
  if (!fullName) return 'Full name is required';
  if (fullName.trim().length < 2) return 'Full name is too short';
  return '';
}