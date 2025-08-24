export const uniqueArray = (arr: any[]): any[] => {
  return [...new Set(arr)];
};

export const flattenArray = (arr: any[]): any[] => {
  return arr.reduce((flat, toFlatten) => {
    return flat.concat(Array.isArray(toFlatten) ? flattenArray(toFlatten) : toFlatten);
  }, []);
};