export function validateField(validationRules, name, value) {
  const rule = validationRules[name];
  return rule ? rule(value) : "";
}

export function validateForm(validationRules, values) {
  const errors = {};
  for (const [name, value] of Object.entries(values)) {
    const error = validateField(validationRules, name, value);
    if (error) errors[name] = error;
  }
  return errors;
}
