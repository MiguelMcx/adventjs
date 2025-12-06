function manufactureGifts(
  giftsToProduce: Array<{ toy: string, quantity: number }>
): string[] {
  let result: string[] = [];
  for (const regalo of giftsToProduce) {
    const regalonombre = regalo.toy;
    const cantidad = regalo.quantity;
    if (typeof cantidad === "number" && cantidad > 0) {
      for (let i = 0; i < cantidad; i++) {
        result.push(regalonombre);
      }
    }
  }

  return result;
}