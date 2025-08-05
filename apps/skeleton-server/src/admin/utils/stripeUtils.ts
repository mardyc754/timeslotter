import stripeModule from 'stripe';

export async function isPriceSetForProduct(
  stripe: stripeModule,
  productId: string,
  price: number
) {
  const existingPrices = await stripe.prices.list({
    product: productId
  });

  return existingPrices.data.some(
    (existingPrice) =>
      existingPrice.unit_amount === price * 100 &&
      existingPrice.currency === 'pln'
  );
}

export async function deactivateStripeProductAndPrices(
  stripe: stripeModule,
  productId: string,
  defaultPriceId: string | null,
  otherPriceIds: (string | null)[]
) {
  await stripe.products.update(productId, {
    active: false
  });

  if (defaultPriceId) {
    await stripe.prices.update(defaultPriceId, {
      active: false
    });
  }

  for (const priceId of otherPriceIds) {
    if (!priceId) {
      continue;
    }
    await stripe.prices.update(priceId, {
      active: false
    });
  }
}

export function getNewPriceVersion(servicePrices: { version?: number }[]) {
  return Math.max(0, ...servicePrices.map((sp) => sp.version ?? 0)) + 1;
}
