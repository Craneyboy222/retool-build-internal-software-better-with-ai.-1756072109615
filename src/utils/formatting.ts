export const formatJSON = (data: any): string => {
  try {
    return JSON.stringify(data, null, 2);
  } catch (error) {
    console.error('Error formatting JSON:', error);
    return '';
  }
};

export const formatNumber = (num: number, decimals: number = 2): string => {
  return num.toFixed(decimals);
};