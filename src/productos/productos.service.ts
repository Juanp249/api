import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductosService {
  private productos = [
    {
      id: '1',
      nombre: 'Camiseta',
      precio: 200,
      imagen: '/HOMBRE-CAMISETA-AZUL.JPG',
    },
    {
      id: '2',
      nombre: 'Pantalón',
      precio: 350,
      imagen: '/Pantalonazul.JPG',
    },
    {
      id: '3',
      nombre: 'Tenis',
      precio: 600,
      imagen: '/Tenis.JPG',
    },
  ];

  getTodosLosProductos() {
    return this.productos;
  }

  getProductoPorId(id: string) {
    return this.productos.find((p) => p.id === id);
  }
}
