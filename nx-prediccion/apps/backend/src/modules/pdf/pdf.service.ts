import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Pdf } from '@prisma/client';

@Injectable()
export class PdfService {
  constructor(private prisma: PrismaService) {}

  async getAll(): Promise<Pdf[]> {
    return this.prisma.pdf.findMany();
  }

  async getById(id: number): Promise<Pdf> {
    const pdf = await this.prisma.pdf.findUnique({ where: { id_pdf: id } });
    if (!pdf) throw new NotFoundException(`PDF con id ${id} no encontrado`);
    return pdf;
  }

  async create(data: Omit<Pdf, 'id_pdf'>): Promise<Pdf> {
    try {
      return await this.prisma.pdf.create({ data });
    } catch (error) {
      throw new InternalServerErrorException('Error al crear el PDF');
    }
  }

  async createMany(data: Omit<Pdf, 'id_pdf'>[]): Promise<{ count: number }> {
    try {
      return await this.prisma.pdf.createMany({ data });
    } catch (error) {
      throw new InternalServerErrorException('Error al crear múltiples PDFs');
    }
  }

  async update(id: number, data: Partial<Omit<Pdf, 'id_pdf'>>): Promise<Pdf> {
    await this.getById(id); // valida existencia
    try {
      return await this.prisma.pdf.update({ where: { id_pdf: id }, data });
    } catch (error) {
      throw new InternalServerErrorException('Error al actualizar el PDF');
    }
  }

  async delete(id: number): Promise<Pdf> {
    await this.getById(id); // valida existencia
    try {
      return await this.prisma.pdf.delete({ where: { id_pdf: id } });
    } catch (error) {
      throw new InternalServerErrorException('Error al eliminar el PDF');
    }
  }

  async getByExamen(id_examen: number): Promise<Pdf[]> {
    return this.prisma.pdf.findMany({ where: { id_examen } });
  }
}
