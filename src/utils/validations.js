export function required(value) {
  if (!value || (typeof value === "string" && value.trim() === "")) {
    return "This field is required";
  }
  return null;
}

export function minLength(value, n) {
  if (!value || value.trim().length < n) {
    return `Must be at least ${n} characters`;
  }
  return null;
}
