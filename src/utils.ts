export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("ms-MY", {
    style: "currency",
    currency: "MYR",
    trailingZeroDisplay: "stripIfInteger",
  }).format(price);
};

export const sleep = (timeout: number = 150) => {
  return new Promise((res) => {
    setTimeout(res, timeout);
  });
};
