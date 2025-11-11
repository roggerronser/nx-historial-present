import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Resultado } from '@prisma/client';

@Injectable()
export class ResultadoService {
  constructor(private readonly prisma: PrismaService) {}

  // Obtener todos los resultados
  async getAll(): Promise<Resultado[]> {
    return this.prisma.resultado.findMany();
  }

  // Obtener resultado por ID
  async getById(id: number): Promise<Resultado> {
    const resultado = await this.prisma.resultado.findUnique({
      where: { id_resultado: id },
    });
    if (!resultado) throw new NotFoundException(`Resultado con id ${id} no encontrado`);
    return resultado;
  }

  // Crear nuevo resultado
  async create(data: Omit<Resultado, 'id_resultado'>): Promise<Resultado> {
    return this.prisma.resultado.create({ data });
  }

  // Actualizar resultado
  async update(id: number, data: Partial<Omit<Resultado, 'id_resultado'>>): Promise<Resultado> {
    await this.getById(id); // validar existencia
    return this.prisma.resultado.update({
      where: { id_resultado: id },
      data,
    });
  }

  // Eliminar resultado
  async delete(id: number): Promise<Resultado> {
    await this.getById(id); // validar existencia
    return this.prisma.resultado.delete({
      where: { id_resultado: id },
    });
  }
}
