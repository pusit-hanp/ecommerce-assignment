type FlattenedObject = Record<string, string | number | boolean | null>;

export const flattenCart = (obj: unknown, prefix = ""): FlattenedObject => {
  let result: FlattenedObject = {};

  if (obj === null || typeof obj !== "object") {
    return { [prefix]: obj as string | number | boolean };
  }

  if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      // Use standard dot notation for array indices: items.0.id
      const newPrefix = prefix ? `${prefix}.${index}` : `${index}`;
      const flattenedItem = flattenCart(item, newPrefix);
      result = { ...result, ...flattenedItem };
    });
    return result;
  }

  for (const [key, value] of Object.entries(obj)) {
    const newPrefix = prefix ? `${prefix}.${key}` : key;
    const flattenedValue = flattenCart(value, newPrefix);
    result = { ...result, ...flattenedValue };
  }

  return result;
};
