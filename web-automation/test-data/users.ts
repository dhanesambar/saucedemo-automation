import { requireEnv } from '../utils/env';

export interface User {
  username: string;
  password: string;
}

export const users = {
  standard:    { username: 'standard_user',            password: requireEnv('GLOBAL_USER_PASSWORD') },
  lockedOut:   { username: 'locked_out_user',          password: requireEnv('GLOBAL_USER_PASSWORD') },
  problem:     { username: 'problem_user',             password: requireEnv('GLOBAL_USER_PASSWORD') },
  performance: { username: 'performance_glitch_user',  password: requireEnv('GLOBAL_USER_PASSWORD') },
  error:       { username: 'error_user',               password: requireEnv('GLOBAL_USER_PASSWORD') },
  visual:      { username: 'visual_user',              password: requireEnv('GLOBAL_USER_PASSWORD') },
} satisfies Record<string, User>;

export const invalidUser: User = {
  username: 'standard_user', password: requireEnv('INVALID_USER_PASSWORD')
};