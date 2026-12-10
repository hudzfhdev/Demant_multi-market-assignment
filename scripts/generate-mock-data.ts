import { Product } from "@/types";
import { faker } from "@faker-js/faker";
import { writeFile } from "fs/promises";

const genMockData = (totalCount: number = 30) => {
  const output = [] as Product[];
  for (let count = 1; count <= totalCount; count++) {
    const productName = faker.commerce.product();
    output.push({
      id: faker.string.uuid({ version: 7 }),
      slug: productName
        .split(" ")
        .map((w) => w.toLocaleLowerCase())
        .join("-"),
      name: productName,
      summary: faker.commerce.productDescription(),
      category: faker.commerce.productMaterial(),
      price: faker.commerce.price(),
      currency: "MYR",
      image: {
        url: faker.image.url({ width: 200, height: 200 }),
        alt: `image of ${productName}`,
        width: 200,
        height: 200,
      },
      updatedAt: "2024-05-23T08:56:21.618Z",
    });
  }
  return output;
};

const run = async () => {
  try {
    const data = genMockData();
    const content = `
      const productsMockData = ${JSON.stringify(data)}
    `;
    await writeFile("./src/mock/products.ts", content);
    console.log("---- Success: Mock Data Generated ----");
    process.exit(0);
  } catch (err) {
    console.error("---- Error: Unable to generate mock data ----");
    console.error(err);
    process.exit(1);
  }
};

run();
