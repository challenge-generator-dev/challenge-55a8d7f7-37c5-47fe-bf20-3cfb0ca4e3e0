import { Product } from '../../domain/models/product.model';

/**
 * Catálogo inicial del adaptador en memoria.
 *
 * Los identificadores son cadenas estables para que las pruebas y los ejemplos
 * puedan referenciar productos concretos. El repositorio nunca expone estas
 * instancias directamente: cada instancia de aplicación recibe su propia copia.
 */
export const seedProducts: Product[] = [
  {
    id: '1',
    name: 'Laptop Pro',
    price: 1499.99,
    stock: 8,
    category: 'Computadores',
  },
  {
    id: '2',
    name: 'Mouse inalámbrico',
    price: 25.5,
    stock: 50,
    category: 'Accesorios',
  },
  {
    id: '3',
    name: 'Teclado mecánico',
    price: 89.9,
    stock: 20,
    category: 'Accesorios',
  },
  {
    id: '4',
    name: 'Monitor 27 pulgadas',
    price: 329,
    stock: 15,
    category: 'Monitores',
  },
  {
    id: '5',
    name: 'Auriculares Bluetooth',
    price: 59.99,
    stock: 0,
    category: 'Audio',
  },
  {
    id: '6',
    name: 'Silla ergonómica',
    price: 210,
    stock: 10,
    category: 'Mobiliario',
  },
];

/**
 * Crea una copia independiente del catálogo inicial.
 *
 * Se utiliza al construir adaptadores para evitar que una prueba o una
 * instancia de la aplicación modifique el estado observado por otra.
 *
 * @returns Los productos iniciales con objetos nuevos en cada posición.
 */
export function cloneSeedProducts(): Product[] {
  return seedProducts.map((product) => ({ ...product }));
}