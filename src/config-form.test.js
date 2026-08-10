import assert from "assert";
import { validateConfigForm } from "./config-form-utils.js";

function runTests() {
  const validValues = {
    projectName: "My Project",
    apiBaseUrl: "https://api.example.com",
    environment: "development",
    requestTimeout: "30",
    enableDebug: true,
    notificationEmail: "user@example.com",
  };
  const validErrors = validateConfigForm(validValues);
  assert.deepStrictEqual(
    validErrors,
    {},
    "Valid configuration should return no errors.",
  );

  const missingName = {
    projectName: "",
    apiBaseUrl: "https://api.example.com",
    environment: "development",
    requestTimeout: "30",
    enableDebug: false,
    notificationEmail: "user@example.com",
  };
  const missingNameErrors = validateConfigForm(missingName);
  assert.strictEqual(
    missingNameErrors.projectName,
    "Project name is required.",
  );
  assert.strictEqual(Object.keys(missingNameErrors).length, 1);

  const invalidUrl = {
    projectName: "My Project",
    apiBaseUrl: "not-a-url",
    environment: "development",
    requestTimeout: "30",
    enableDebug: false,
    notificationEmail: "user@example.com",
  };
  const invalidUrlErrors = validateConfigForm(invalidUrl);
  assert.strictEqual(
    invalidUrlErrors.apiBaseUrl,
    "Enter a valid URL (e.g. https://api.example.com).",
  );
  assert.strictEqual(Object.keys(invalidUrlErrors).length, 1);

  const invalidTimeout = {
    projectName: "My Project",
    apiBaseUrl: "https://api.example.com",
    environment: "development",
    requestTimeout: "0",
    enableDebug: false,
    notificationEmail: "user@example.com",
  };
  const invalidTimeoutErrors = validateConfigForm(invalidTimeout);
  assert.strictEqual(
    invalidTimeoutErrors.requestTimeout,
    "Request timeout must be between 1 and 300 seconds.",
  );
  assert.strictEqual(Object.keys(invalidTimeoutErrors).length, 1);

  const invalidEmail = {
    projectName: "My Project",
    apiBaseUrl: "https://api.example.com",
    environment: "development",
    requestTimeout: "30",
    enableDebug: false,
    notificationEmail: "invalid-email",
  };
  const invalidEmailErrors = validateConfigForm(invalidEmail);
  assert.strictEqual(
    invalidEmailErrors.notificationEmail,
    "Enter a valid email address.",
  );
  assert.strictEqual(Object.keys(invalidEmailErrors).length, 1);

  console.log("All config-form validation tests passed.");
}

runTests();
