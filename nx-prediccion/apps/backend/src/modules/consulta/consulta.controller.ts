import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ConsultaService } from './consulta.service';
import { Consulta } from '@prisma/client';

@Controller('consulta')
export class ConsultaController {
  constructor(private readonly consultaService: ConsultaService) {}

  @Get()
  getAll(): Promise<Consulta[]> {
    return this.consultaService.getAll();
  }

  @Get(':id')
  getById(@Param('id') id: string): Promise<Consulta> {
    return this.consultaService.getById(+id);
  }

  @Post()
  create(@Body() data: Omit<Consulta, 'id_consulta'> & { id_sintoma: number[] }): Promise<Consulta> {
    return this.consultaService.create(data);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() data: Partial<Omit<Consulta, 'id_consulta'>> & { id_sintoma?: number[] }
  ): Promise<Consulta> {
    return this.consultaService.update(+id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<Consulta> {
    return this.consultaService.delete(+id);
  }
}
