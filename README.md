
> Capstone project for the Frontend AI Engineering program at FlyRank — AI-driven workflow (Claude Code / Cursor), Git, and development best practices.

## Tech Stack
- Node.js v24.11.1
- Cursor as IDE
- Git / GitHub for version control

## Setup
```bash
git clone <YOUR_REPO_URL>
cd flyrank-capstone
```

## Status
- **Phase:** Bootstrap — repository, docs, and tooling conventions are in place.
- **App:** No application scaffold yet (`package.json`, `src/`, dev scripts coming next).
- **Next:** Initialize the React + Tailwind project and document install/run commands here.

## Project Engineering Rules: Prompting & Refactoring

1. **Explicit Constraints Over Implicit Expectations**
   Vague prompts force the AI to make assumptions about architecture, data types, and error handling. Always define explicit constraints—such as mandatory payload normalization (`trim()`, type casting), strict error boundaries, and concurrency safeguards (`isSubmitting`)—to eliminate unwanted behavioral variation.

2. **Decouple Business Logic from UI Architecture**
   Never accept single-file AI outputs for complex components. Prompts must explicitly instruct the separation of concerns: extract validation rules into utility modules (`config-form-utils.js`), generic logic into helpers (`form-helpers.js`), and reserve the component (`form.jsx`) strictly for UI state and rendering to ensure unit testability.

3. **Mandatory Verification & Accessibility Auditing**
   Structured prompts must enforce a mandatory verification step requiring both the implementation and its corresponding test suite (`.test.js` / `.test.jsx`). Furthermore, AI-generated code must be explicitly audited for screen-reader signaling (`aria-invalid`, `aria-describedby`, `role="alert"`) and keyboard focus management before merging.