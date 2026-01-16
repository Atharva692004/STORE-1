import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Create sample products
  const products = [
    {
      name: 'Laptop',
      category: 'Electronics',
      price: 999.99,
      stock: 15,
      description: 'High-performance laptop for work and gaming'
    },
    {
      name: 'Wireless Mouse',
      category: 'Electronics',
      price: 29.99,
      stock: 50,
      description: 'Ergonomic wireless mouse with long battery life'
    },
    {
      name: 'Office Chair',
      category: 'Furniture',
      price: 199.99,
      stock: 20,
      description: 'Comfortable office chair with lumbar support'
    },
    {
      name: 'Desk Lamp',
      category: 'Furniture',
      price: 39.99,
      stock: 30,
      description: 'LED desk lamp with adjustable brightness'
    },
    {
      name: 'Notebook',
      category: 'Stationery',
      price: 5.99,
      stock: 100,
      description: 'A5 ruled notebook, 200 pages'
    },
    {
      name: 'Pen Set',
      category: 'Stationery',
      price: 12.99,
      stock: 75,
      description: 'Set of 10 ballpoint pens in assorted colors'
    },
    {
      name: 'Water Bottle',
      category: 'Accessories',
      price: 19.99,
      stock: 40,
      description: 'Stainless steel water bottle, 750ml'
    },
    {
      name: 'Backpack',
      category: 'Accessories',
      price: 49.99,
      stock: 25,
      description: 'Durable backpack with laptop compartment'
    },
    {
      name: 'Headphones',
      category: 'Electronics',
      price: 79.99,
      stock: 35,
      description: 'Noise-cancelling wireless headphones'
    },
    {
      name: 'Coffee Mug',
      category: 'Accessories',
      price: 14.99,
      stock: 60,
      description: 'Ceramic coffee mug with handle'
    }
  ];

  // Insert products
  for (const product of products) {
    await prisma.product.create({
      data: product
    });
    console.log(`Created product: ${product.name}`);
  }

  console.log('Seed completed!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
