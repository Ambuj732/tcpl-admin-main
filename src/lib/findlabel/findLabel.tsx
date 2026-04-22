export const findLabel = (arr: any[], id: any): string => {
  if (Array.isArray(arr) && arr.length > 0) {
    const labelValue = arr.find((item: any) => item && item.value === id);
    return labelValue ? labelValue.label || "" : "";
  }
  return "";
};
