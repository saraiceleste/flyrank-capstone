import { useState } from 'react';

const INITIAL_VALUES = {
  projectName: '',
  apiBaseUrl: '',
  environment: 'development',
  requestTimeout: '30',
  enableDebug: false,
  notificationEmail: '',
};

const VALIDATION_RULES = {
  projectName: (value) => {
    if (!value.trim()) return 'Project name is required.';
    if (value.trim().length < 3) return 'Project name must be at least 3 characters.';
    if (value.trim().length > 50) return 'Project name must be 50 characters or fewer.';
    if (!/^[a-zA-Z0-9\s\-_]+$/.test(value.trim())) {
      return 'Project name may only contain letters, numbers, spaces, hyphens, and underscores.';
    }
    return '';
  },
  apiBaseUrl: (value) => {
    if (!value.trim()) return 'API base URL is required.';
    try {
      const url = new URL(value.trim());
      if (!['http:', 'https:'].includes(url.protocol)) {
        return 'API base URL must use http or https.';
      }
    } catch {
      return 'Enter a valid URL (e.g. https://api.example.com).';
    }
    return '';
  },
  environment: (value) => {
    const allowed = ['development', 'staging', 'production'];
    if (!allowed.includes(value)) return 'Select a valid environment.';
    return '';
  },
  requestTimeout: (value) => {
    if (!value.trim()) return 'Request timeout is required.';
    const timeout = Number(value);
    if (Number.isNaN(timeout)) return 'Request timeout must be a number.';
    if (!Number.isInteger(timeout)) return 'Request timeout must be a whole number.';
    if (timeout < 1 || timeout > 300) return 'Request timeout must be between 1 and 300 seconds.';
    return '';
  },
  notificationEmail: (value) => {
    if (!value.trim()) return '';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value.trim())) return 'Enter a valid email address.';
    return '';
  },
};

function validateField(name, value) {
  const rule = VALIDATION_RULES[name];
  return rule ? rule(value) : '';
}

function validateForm(values) {
  const errors = {};
  for (const [name, value] of Object.entries(values)) {
    const error = validateField(name, value);
    if (error) errors[name] = error;
  }
  return errors;
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-sm text-red-600">
      {message}
    </p>
  );
}

export default function ConfigurationForm({ onSubmit }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setValues((prev) => ({ ...prev, [name]: nextValue }));

    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, nextValue) }));
    }
  }

  function handleBlur(event) {
    const { name, value, type, checked } = event.target;
    const fieldValue = type === 'checkbox' ? checked : value;

    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, fieldValue) }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    setTouched({
      projectName: true,
      apiBaseUrl: true,
      environment: true,
      requestTimeout: true,
      notificationEmail: true,
    });

    if (Object.keys(nextErrors).length > 0) {
      setSubmitStatus({ type: 'error', message: 'Fix the highlighted errors before saving.' });
      return;
    }

    const config = {
      projectName: values.projectName.trim(),
      apiBaseUrl: values.apiBaseUrl.trim(),
      environment: values.environment,
      requestTimeout: Number(values.requestTimeout),
      enableDebug: values.enableDebug,
      notificationEmail: values.notificationEmail.trim() || null,
    };

    if (onSubmit) {
      onSubmit(config);
    }

    setSubmitStatus({ type: 'success', message: 'Configuration saved successfully.' });
  }

  const inputClass = (name) =>
    [
      'mt-1 block w-full rounded-md border px-3 py-2 text-sm shadow-sm',
      'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1',
      errors[name] && touched[name]
        ? 'border-red-500 bg-red-50'
        : 'border-gray-300 bg-white',
    ].join(' ');

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-lg rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
      aria-labelledby="config-form-title"
    >
      <header className="mb-6">
        <h2 id="config-form-title" className="text-xl font-semibold text-gray-900">
          Configuration
        </h2>
        <p className="mt-1 text-sm text-gray-600">
          Set up your project settings. Required fields are marked with an asterisk.
        </p>
      </header>

      <div className="space-y-5">
        <div>
          <label htmlFor="projectName" className="block text-sm font-medium text-gray-700">
            Project name <span aria-hidden="true">*</span>
          </label>
          <input
            id="projectName"
            name="projectName"
            type="text"
            required
            autoComplete="organization"
            value={values.projectName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.projectName && touched.projectName)}
            aria-describedby={errors.projectName ? 'projectName-error' : undefined}
            className={inputClass('projectName')}
            placeholder="My Application"
          />
          <FieldError id="projectName-error" message={touched.projectName ? errors.projectName : ''} />
        </div>

        <div>
          <label htmlFor="apiBaseUrl" className="block text-sm font-medium text-gray-700">
            API base URL <span aria-hidden="true">*</span>
          </label>
          <input
            id="apiBaseUrl"
            name="apiBaseUrl"
            type="url"
            required
            autoComplete="url"
            value={values.apiBaseUrl}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.apiBaseUrl && touched.apiBaseUrl)}
            aria-describedby={errors.apiBaseUrl ? 'apiBaseUrl-error' : undefined}
            className={inputClass('apiBaseUrl')}
            placeholder="https://api.example.com"
          />
          <FieldError id="apiBaseUrl-error" message={touched.apiBaseUrl ? errors.apiBaseUrl : ''} />
        </div>

        <div>
          <label htmlFor="environment" className="block text-sm font-medium text-gray-700">
            Environment <span aria-hidden="true">*</span>
          </label>
          <select
            id="environment"
            name="environment"
            required
            value={values.environment}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.environment && touched.environment)}
            aria-describedby={errors.environment ? 'environment-error' : undefined}
            className={inputClass('environment')}
          >
            <option value="development">Development</option>
            <option value="staging">Staging</option>
            <option value="production">Production</option>
          </select>
          <FieldError id="environment-error" message={touched.environment ? errors.environment : ''} />
        </div>

        <div>
          <label htmlFor="requestTimeout" className="block text-sm font-medium text-gray-700">
            Request timeout (seconds) <span aria-hidden="true">*</span>
          </label>
          <input
            id="requestTimeout"
            name="requestTimeout"
            type="number"
            min="1"
            max="300"
            required
            value={values.requestTimeout}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.requestTimeout && touched.requestTimeout)}
            aria-describedby={errors.requestTimeout ? 'requestTimeout-error' : undefined}
            className={inputClass('requestTimeout')}
          />
          <FieldError
            id="requestTimeout-error"
            message={touched.requestTimeout ? errors.requestTimeout : ''}
          />
        </div>

        <div>
          <label htmlFor="notificationEmail" className="block text-sm font-medium text-gray-700">
            Notification email
          </label>
          <input
            id="notificationEmail"
            name="notificationEmail"
            type="email"
            autoComplete="email"
            value={values.notificationEmail}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.notificationEmail && touched.notificationEmail)}
            aria-describedby={errors.notificationEmail ? 'notificationEmail-error' : undefined}
            className={inputClass('notificationEmail')}
            placeholder="you@example.com"
          />
          <FieldError
            id="notificationEmail-error"
            message={touched.notificationEmail ? errors.notificationEmail : ''}
          />
        </div>

        <div className="flex items-start gap-3">
          <input
            id="enableDebug"
            name="enableDebug"
            type="checkbox"
            checked={values.enableDebug}
            onChange={handleChange}
            onBlur={handleBlur}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
          />
          <div>
            <label htmlFor="enableDebug" className="text-sm font-medium text-gray-700">
              Enable debug mode
            </label>
            <p className="text-sm text-gray-500">Logs extra request and response details.</p>
          </div>
        </div>
      </div>

      {submitStatus && (
        <p
          role="status"
          className={`mt-6 rounded-md px-3 py-2 text-sm ${
            submitStatus.type === 'success'
              ? 'bg-green-50 text-green-800'
              : 'bg-red-50 text-red-800'
          }`}
        >
          {submitStatus.message}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => {
            setValues(INITIAL_VALUES);
            setErrors({});
            setTouched({});
            setSubmitStatus(null);
          }}
          className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
          Reset
        </button>
        <button
          type="submit"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
          Save configuration
        </button>
      </div>
    </form>
  );
}
