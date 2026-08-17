import { isSupabaseEnabled, getSupabaseClient } from './supabase';

export const STORAGE_KEYS = {
  USERS: 'filipino_users',
  ACTIVE_USER: 'filipino_active_user'
};

export const DEFAULT_ADMIN = {
  email: import.meta.env.VITE_ADMIN_EMAIL || 'admin@lasa-ph.test',
  password: import.meta.env.VITE_ADMIN_PASSWORD || 'LasaAdmin123!'
};

const stringToBuffer = (value) => new TextEncoder().encode(value);

async function hashPassword(password) {
  const digest = await crypto.subtle.digest('SHA-256', stringToBuffer(password));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

async function comparePassword(password, storedHash) {
  const hashedInput = await hashPassword(password);
  return hashedInput === storedHash;
}

export function readUsers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Failed to read registered users', error);
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

export async function ensureLocalAdminAccount() {
  const users = readUsers();
  const adminExists = users.some((user) => user.email.toLowerCase() === DEFAULT_ADMIN.email.toLowerCase());

  if (!adminExists) {
    const passwordHash = await hashPassword(DEFAULT_ADMIN.password);
    const adminUser = {
      id: 'admin-1',
      username: 'Admin',
      email: DEFAULT_ADMIN.email,
      passwordHash,
      role: 'admin',
      permissions: ['admin:access', 'recipes:read', 'recipes:write', 'recipes:delete', 'users:read'],
      memberSince: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    };

    writeUsers([...users, adminUser]);
  }

  return DEFAULT_ADMIN;
}

export function sanitizeUser(user) {
  if (!user) {
    return null;
  }

  const safeUser = { ...user };
  delete safeUser.password;
  delete safeUser.passwordHash;
  return safeUser;
}

export async function registerUser({ username, email, password }) {
  const trimmedEmail = email.trim().toLowerCase();
  const trimmedUsername = username.trim();

  if (isSupabaseEnabled()) {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.auth.signUp({
      email: trimmedEmail,
      password,
      options: {
        data: {
          username: trimmedUsername || trimmedEmail.split('@')[0],
          role: 'member'
        }
      }
    });

    if (error) {
      throw new Error(error.message || 'Registration failed.');
    }

    if (data.user) {
      return sanitizeUser({
        ...data.user,
        username: trimmedUsername || trimmedEmail.split('@')[0],
        role: 'member',
        email: trimmedEmail,
        memberSince: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
      });
    }
  }

  const users = readUsers();

  if (!trimmedEmail || !password) {
    throw new Error('Please provide both email and password.');
  }

  const userExists = users.some((user) => user.email.toLowerCase() === trimmedEmail);
  if (userExists) {
    throw new Error('An account with this email already exists.');
  }

  const passwordHash = await hashPassword(password);
  const newUser = {
    id: `user-${Date.now()}`,
    username: trimmedUsername || trimmedEmail.split('@')[0],
    email: trimmedEmail,
    passwordHash,
    role: 'member',
    permissions: ['recipes:read', 'favorites:write'],
    memberSince: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
  };

  writeUsers([...users, newUser]);
  return sanitizeUser(newUser);
}

export async function signInUser({ email, password }) {
  const trimmedEmail = email.trim().toLowerCase();

  if (isSupabaseEnabled()) {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: trimmedEmail,
      password
    });

    if (error) {
      throw new Error(error.message || 'Invalid email or password.');
    }

    if (data.user) {
      return sanitizeUser({
        ...data.user,
        username: data.user.user_metadata?.username || trimmedEmail.split('@')[0],
        role: data.user.user_metadata?.role || 'member',
        email: trimmedEmail,
        memberSince: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
      });
    }
  }

  const users = readUsers();
  const storedUser = users.find((user) => user.email.toLowerCase() === trimmedEmail);

  if (!storedUser) {
    throw new Error('Invalid email or password.');
  }

  const legacyPasswordMatches = storedUser.password === password;
  const hashedPasswordMatches = storedUser.passwordHash && await comparePassword(password, storedUser.passwordHash);

  if (!legacyPasswordMatches && !hashedPasswordMatches) {
    throw new Error('Invalid email or password.');
  }

  if (legacyPasswordMatches && !storedUser.passwordHash) {
    const passwordHash = await hashPassword(password);
    const updatedUsers = users.map((user) =>
      user.id === storedUser.id ? { ...user, passwordHash } : user
    );
    writeUsers(updatedUsers);
  }

  return sanitizeUser(storedUser);
}

export function getCurrentUser() {
  try {
    const currentUser = localStorage.getItem(STORAGE_KEYS.ACTIVE_USER);
    return currentUser ? JSON.parse(currentUser) : null;
  } catch (error) {
    console.error('Failed to read the active user', error);
    return null;
  }
}

export function setCurrentUser(user) {
  if (!user) {
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_USER);
    return;
  }

  localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, JSON.stringify(sanitizeUser(user)));
}

export function isAdminUser(user) {
  return Boolean(user && (user.role === 'admin' || user.permissions?.includes('admin:access')));
}

export function getSupabaseRoles() {
  return {
    admin: 'admin',
    member: 'member'
  };
}
