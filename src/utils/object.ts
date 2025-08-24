export const deepClone = <T>(obj: T): T => JSON.parse(JSON.stringify(obj));
export const mergeObjects = <T, U>(obj1: T, obj2: U): T & U => ({ ...obj1, ...obj2 });