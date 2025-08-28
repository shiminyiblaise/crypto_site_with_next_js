const getImagePrefix = () => {
  return process.env.NODE_ENV === "production"
    ? "/Crypto/"
    : "";
};

export { getImagePrefix };
 
