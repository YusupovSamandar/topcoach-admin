export function formatLabel(key: string): string {
  return key
    .replace(/-/g, " ") // Replace dashes with spaces
    .replace(/([a-z])([A-Z])/g, "$1 $2") // Insert space before uppercase letters
    .replace(/\b\w/g, (char) => char.toUpperCase()) // Capitalize first letter of each word
    .replace(
      /\b(\w)(\w*)\b/,
      (_, first, rest) => first.toUpperCase() + rest.toLowerCase(),
    ); // Lowercase 2nd word's first letter
}
