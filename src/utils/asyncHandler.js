const asyncHandler = (responseHandler) => {
  return (req, res, next) => {
    Promise.resolve(responseHandler(req, res, next)).catch((error) => {
      console.log(error);
    });
  };
};

export { asyncHandler };
