import { Controller, Get, Param } from '@nestjs/common';
import { ProductosService } from './productos.service';

@Controller('productos')
export class ProductosController {
  constructor(private readonly productosService: ProductosService) {}

  @Get(':id')
  getProductoPorId(@Param('id') id: string) {
    return this.productosService.getProductoPorId(id);
  }

  @Get()
  getTodosLosProductos() {
    return this.productosService.getTodosLosProductos();
  }
}
