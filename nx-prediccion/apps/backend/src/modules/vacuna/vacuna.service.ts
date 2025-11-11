import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Vacuna, TipoVacuna } from '@prisma/client';

@Injectable()
export class VacunaService {
  constructor(private prisma: PrismaService) {}

  async getAll(): Promise<Vacuna[]> {
    return this.prisma.vacuna.findMany({
      include: {
        tipos_vacuna: true, // trae los tipos de vacuna asociados
        paciente: true,
      },
    });
  }

  async getById(id: number): Promise<Vacuna> {
    const vacuna = await this.prisma.vacuna.findUnique({
      where: { id_vacuna: id },
      include: { tipos_vacuna: true, paciente: true },
    });
    if (!vacuna) throw new NotFoundException(`Vacuna con id ${id} no encontrada`);
    return vacuna;
  }

  async create(data: Omit<Vacuna, 'id_vacuna'> & { id_tipo_vacuna: number[] }): Promise<Vacuna> {
    return this.prisma.vacuna.create({
      data: {
        temperatura_vacuna: data.temperatura_vacuna,
        fc_vacuna: data.fc_vacuna,
        fr_vacuna: data.fr_vacuna,
        mucosa_vacuna: data.mucosa_vacuna,
        aplicacion_vacuna: data.aplicacion_vacuna,
        fecha_vacuna: data.fecha_vacuna,
        proxima_vacuna: data.proxima_vacuna,
        estado_vacuna: data.estado_vacuna,
        id_paciente: data.id_paciente,
        tipos_vacuna: {
          connect: data.id_tipo_vacuna.map(id => ({ id_tipo_vacuna: id }))
        }
      },
      include: {
        tipos_vacuna: true
      }
    });
  }
  

  async update(
    id: number,
    data: Partial<Omit<Vacuna, 'id_vacuna'>> & { id_tipo_vacuna?: number[] }
  ): Promise<Vacuna> {
    await this.getById(id);

    return this.prisma.vacuna.update({
      where: { id_vacuna: id },
      data: {
        ...data,
        tipos_vacuna: data.id_tipo_vacuna
          ? { set: data.id_tipo_vacuna.map(id => ({ id_tipo_vacuna: id })) }
          : undefined,
      },
      include: { tipos_vacuna: true },
    });
  }

  async delete(id: number): Promise<Vacuna> {
    await this.getById(id);
    return this.prisma.vacuna.delete({ where: { id_vacuna: id } });
  }
}
