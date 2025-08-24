export const capitalize = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const sanitizeInput = (input: string): string => {
  return input.replace(/<[^>]*>/g, '');
};