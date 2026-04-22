interface FindErrorType {
  path: string;
  message: string;
}

export const FindError = (array: FindErrorType[], name: string) => {
  if (Array.isArray(array) && array?.length) {
    const errorMessage = array?.find((ele: FindErrorType) => ele.path === name);
    return errorMessage;
  }
  return null;
};
