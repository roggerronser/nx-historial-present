import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { TipoVacunaService } from './tipo-vacuna.service';
import { TipoVacuna } from '@prisma/client';

@Controller('tipo-vacuna')
export class TipoVacunaController {
  constructor(private readonly tipoVacunaService: TipoVacunaService) {}

  @Get()
  getAll(): Promise<TipoVacuna[]> {
    return this.tipoVacunaService.getAll();
  }

  @Get(':id')
  getById(@Param('id') id: string): Promise<TipoVacuna> {
    return this.tipoVacunaService.getById(Number(id));
  }

  @Post()
  create(@Body() data: Omit<TipoVacuna, 'id_tipo_vacuna'>): Promise<TipoVacuna> {
    return this.tipoVacunaService.create(data);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() data: Partial<Omit<TipoVacuna, 'id_tipo_vacuna'>>
  ): Promise<TipoVacuna> {
    return this.tipoVacunaService.update(Number(id), data);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<TipoVacuna> {
    return this.tipoVacunaService.delete(Number(id));
  }
}
