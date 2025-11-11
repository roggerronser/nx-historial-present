import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { PdfService } from './pdf.service';
import { Pdf } from '@prisma/client';

@Controller('pdf')
export class PdfController {
  constructor(private readonly pdfService: PdfService) {}

  // Primero rutas específicas para evitar conflicto con :id
  @Get('examen/:id')
  getByExamen(@Param('id') id: string): Promise<Pdf[]> {
    return this.pdfService.getByExamen(+id);
  }

  @Get()
  getAll(): Promise<Pdf[]> {
    return this.pdfService.getAll();
  }

  @Get(':id')
  getById(@Param('id') id: string): Promise<Pdf> {
    return this.pdfService.getById(+id);
  }

  @Post()
  create(@Body() data: Omit<Pdf, 'id_pdf'>): Promise<Pdf> {
    return this.pdfService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Omit<Pdf, 'id_pdf'>>): Promise<Pdf> {
    return this.pdfService.update(+id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<Pdf> {
    return this.pdfService.delete(+id);
  }
}
