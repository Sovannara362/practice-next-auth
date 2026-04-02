import headerToken from "../lib/headers";

export default async function getAllProductService() {
  const headers = await headerToken();

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products`, {
    headers,
  });

  const products = await res.json();
  console.log("products in service: ", products);
  return products;
}
