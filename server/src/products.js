// Server catalog — single-product store. Synced with recovery-system/lib/catalog.ts
const PRODUCTS = [
  {
    id: 'vision',
    slug: 'vision',
    title: 'Noctip',
    description: 'Gafas con lentes laterales y filtro amarillo UV400 que se ponen sobre las gafas graduadas.',
    price: 24.99,
    category: 'vision',
    brand: 'Noctip',
    stock: 100,
  },
  {
    id: 'vision-duo',
    slug: 'vision-duo',
    title: 'Noctip — Pack Dúo (2 pares)',
    description: 'Dos pares de gafas con lentes laterales y filtro amarillo UV400.',
    price: 39.99,
    category: 'vision',
    brand: 'Noctip',
    stock: 50,
  },
  {
    id: 'vision-trio',
    slug: 'vision-trio',
    title: 'Noctip — Pack Familia (3 pares)',
    description: 'Tres pares de gafas con lentes laterales y filtro amarillo UV400.',
    price: 54.99,
    category: 'vision',
    brand: 'Noctip',
    stock: 30,
  },
];

export default PRODUCTS;
