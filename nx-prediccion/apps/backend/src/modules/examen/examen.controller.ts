import { Controller, Get, Post, Param, Body, Put, Delete } from '@nestjs/common';
import { ExamenService } from './examen.service';
import { Examen } from '@prisma/client';

@Controller('examen')
export class ExamenController {
  constructor(private readonly examenService: ExamenService) {}

  @Get()
  getAll(): Promise<Examen[]> {
    return this.examenService.getAll();
  }

  @Get(':id')
  getById(@Param('id') id: string): Promise<Examen> {
    return this.examenService.getById(+id);
  }

  @Post()
  create(@Body() data: Omit<Examen, 'id_examen'>): Promise<Examen> {
    return this.examenService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Omit<Examen, 'id_examen'>>): Promise<Examen> {
    return this.examenService.update(+id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<Examen> {
    return this.examenService.delete(+id);
  }

  @Get('consulta/:id')
  getByConsulta(@Param('id') id: string): Promise<Examen[]> {
    return this.examenService.getByConsulta(+id);
  }
}
