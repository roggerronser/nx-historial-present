import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { SintomaService } from './sintoma.service';
import { Sintoma } from '@prisma/client';

@Controller('sintoma')
export class SintomaController {
  constructor(private readonly sintomaService: SintomaService) {}

  @Get()
  getAll(): Promise<Sintoma[]> {
    return this.sintomaService.getAll();
  }

  @Get(':id')
  getById(@Param('id') id: string): Promise<Sintoma> {
    return this.sintomaService.getById(+id);
  }

  @Post()
  create(@Body() data: Omit<Sintoma, 'id_sintoma'>): Promise<Sintoma> {
    return this.sintomaService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Omit<Sintoma, 'id_sintoma'>>): Promise<Sintoma> {
    return this.sintomaService.update(+id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<Sintoma> {
    return this.sintomaService.delete(+id);
  }
}
