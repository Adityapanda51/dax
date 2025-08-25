// Validation rules for form inputs
export interface ValidationRule {
  required?: boolean;
  pattern?: RegExp;
  minLength?: number;
  maxLength?: number;
  custom?: (value: string, formData?: any) => string | null;
}

export interface ValidationErrors {
  [key: string]: string;
}

// Validation functions
export const validators = {
  name: (value: string): string | null => {
    if (!value) return 'Name is required';
    if (!/^[a-zA-Z\s]+$/.test(value)) return 'Name can only contain alphabets and spaces';
    if (value.length < 2) return 'Name must be at least 2 characters';
    if (value.length > 50) return 'Name must be less than 50 characters';
    return null;
  },

  username: (value: string): string | null => {
    if (!value) return 'Username is required';
    if (!/^[a-zA-Z0-9@#$%^&+=!]+$/.test(value)) {
      return 'Username can only contain letters, numbers, and special characters (@#$%^&+=!)';
    }
    if (value.length < 3) return 'Username must be at least 3 characters';
    if (value.length > 20) return 'Username must be less than 20 characters';
    return null;
  },

  password: (value: string, username?: string): string | null => {
    if (!value) return 'Password is required';
    if (!/^[a-zA-Z0-9@#$%^&+=!]+$/.test(value)) {
      return 'Password can only contain letters, numbers, and special characters (@#$%^&+=!)';
    }
    if (value.length < 6) return 'Password must be at least 6 characters';
    if (value.length > 50) return 'Password must be less than 50 characters';
    if (username && value === username) return 'Password cannot be the same as username';
    return null;
  },

  confirmPassword: (value: string, password?: string): string | null => {
    if (!value) return 'Please confirm your password';
    if (value !== password) return 'Passwords do not match';
    return null;
  },

  email: (value: string): string | null => {
    if (!value) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return 'Please enter a valid email address';
    if (value.length > 100) return 'Email must be less than 100 characters';
    return null;
  },

  phone: (value: string): string | null => {
    if (!value) return 'Phone number is required';
    // Matches country code + phone number format
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    if (!phoneRegex.test(value.replace(/[\s-]/g, ''))) {
      return 'Please enter a valid phone number with country code';
    }
    return null;
  },
};

// Validate entire form
export const validateForm = (
  formData: Record<string, string>,
  validationRules: Record<string, ValidationRule>
): ValidationErrors => {
  const errors: ValidationErrors = {};

  Object.keys(validationRules).forEach((field) => {
    const rule = validationRules[field];
    const value = formData[field] || '';

    if (rule.required && !value) {
      errors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
      return;
    }

    if (rule.pattern && !rule.pattern.test(value)) {
      errors[field] = `${field} format is invalid`;
      return;
    }

    if (rule.minLength && value.length < rule.minLength) {
      errors[field] = `${field} must be at least ${rule.minLength} characters`;
      return;
    }

    if (rule.maxLength && value.length > rule.maxLength) {
      errors[field] = `${field} must be less than ${rule.maxLength} characters`;
      return;
    }

    if (rule.custom) {
      const error = rule.custom(value, formData);
      if (error) {
        errors[field] = error;
      }
    }
  });

  return errors;
};
