/* Form configuration */

export const FORM_CONFIG = {
  validation: {
    emailPattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
    passwordMinLength: 8,
    usernamePattern: /^[a-zA-Z0-9]+$/,
    allowSpecialChars: false
  },
  submission: {
    retryOnFailure: 3,
    timeout: 5000 // In milliseconds
  }
};