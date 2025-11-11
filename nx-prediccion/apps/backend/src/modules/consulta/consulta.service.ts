import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Consulta } from '@prisma/client';

@Injectable()
export class ConsultaService {
  constructor(private prisma: PrismaService) {}

  // Obtener todas las consultas
  async getAll(): Promise<Consulta[]> {
    return this.prisma.consulta.findMany({
      include: { sintomas: true, paciente: true },
    });
  }

  // Obtener una consulta por ID
  async getById(id: number): Promise<Consulta> {
    const consulta = await this.prisma.consulta.findUnique({
      where: { id_consulta: id },
      include: { sintomas: true, paciente: true },
    });
    if (!consulta) throw new NotFoundException(`Consulta con id ${id} no encontrada`);
    return consulta;
  }

  // Crear una nueva consulta con múltiples síntomas
  async create(
    data: Omit<Consulta, 'id_consulta'> & { id_sintoma: number[] }
  ): Promise<Consulta> {
    return this.prisma.consulta.create({
      data: {
        edad: data.edad,
        anamnesis: data.anamnesis,
        caracteristica: data.caracteristica,
        temperatura: data.temperatura,
        fc: data.fc,
        fr: data.fr,
        hidratacion: data.hidratacion,
        mucosas: data.mucosas,
        tiempo_relleno_capilar: data.tiempo_relleno_capilar,
        spo2: data.spo2,
        glucosa: data.glucosa,
        presion_arterial: data.presion_arterial,
        otros: data.otros,
        fecha_consulta: new Date(data.fecha_consulta),
        estado_consulta: data.estado_consulta,
        id_paciente: data.id_paciente,
        sintomas: {
          connect: data.id_sintoma.map(id => ({ id_sintoma: id })),
        },
      },
      include: { sintomas: true, paciente: true },
    });
  }

  // Actualizar consulta y sus síntomas
  async update(
    id: number,
    data: Partial<Omit<Consulta, 'id_consulta'>> & { id_sintoma?: number[] }
  ): Promise<Consulta> {
    await this.getById(id);

    return this.prisma.consulta.update({
      where: { id_consulta: id },
      data: {
        ...data,
        fecha_consulta: data.fecha_consulta ? new Date(data.fecha_consulta) : undefined,
        sintomas: data.id_sintoma
          ? { set: data.id_sintoma.map(id => ({ id_sintoma: id })) }
          : undefined,
      },
      include: { sintomas: true, paciente: true },
    });
  }

  // Eliminar consulta
  async delete(id: number): Promise<Consulta> {
    await this.getById(id);
    return this.prisma.consulta.delete({ where: { id_consulta: id } });
  }
}
