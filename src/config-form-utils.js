import { validateForm } from "./form-helpers.js";

export const INITIAL_VALUES = {
  projectName: "",
  apiBaseUrl: "",
  environment: "development",
  requestTimeout: "30",
  enableDebug: false,
  notificationEmail: "",
};

export const VALIDATION_RULES = {
  projectName: (value) => {
    if (!value.trim()) return "Project name is required.";
    if (value.trim().length < 3)
      return "Project name must be at least 3 characters.";
    if (value.trim().length > 50)
      return "Project name must be 50 characters or fewer.";
    if (!/^[a-zA-Z0-9\s\-_]+$/.test(value.trim())) {
      return "Project name may only contain letters, numbers, spaces, hyphens, and underscores.";
    }
    return "";
  },
  apiBaseUrl: (value) => {
    if (!value.trim()) return "API base URL is required.";
    try {
      const url = new URL(value.trim());
      if (!["http:", "https:"].includes(url.protocol)) {
        return "API base URL must use http or https.";
      }
    } catch {
      return "Enter a valid URL (e.g. https://api.example.com).";
    }
    return "";
  },
  environment: (value) => {
    const allowed = ["development", "staging", "production"];
    if (!allowed.includes(value)) return "Select a valid environment.";
    return "";
  },
  requestTimeout: (value) => {
    if (!value.trim()) return "Request timeout is required.";
    const timeout = Number(value);
    if (Number.isNaN(timeout)) return "Request timeout must be a number.";
    if (!Number.isInteger(timeout))
      return "Request timeout must be a whole number.";
    if (timeout < 1 || timeout > 300)
      return "Request timeout must be between 1 and 300 seconds.";
    return "";
  },
  enableDebug: () => "",
  notificationEmail: (value) => {
    if (!value.trim()) return "";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value.trim())) return "Enter a valid email address.";
    return "";
  },
};

export function validateField(name, value) {
  const rule = VALIDATION_RULES[name];
  return rule ? rule(value) : "";
}

export function validateConfigForm(values) {
  return validateForm(VALIDATION_RULES, values);
}
