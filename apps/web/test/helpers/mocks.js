/**
 * Mock handlers and utilities for testing
 */

export const mockFormSubmit = {
  submit: vi.fn(),
};

export const mockSocialLogin = {
  github: vi.fn(),
  gmail: vi.fn(),
};

export const mockPasswordReset = {
  send: vi.fn(),
};

export const mockSignup = {
  create: vi.fn(),
};

export const resetAllMocks = () => {
  mockFormSubmit.submit.mockReset();
  mockSocialLogin.github.mockReset();
  mockSocialLogin.gmail.mockReset();
  mockPasswordReset.send.mockReset();
  mockSignup.create.mockReset();
};
