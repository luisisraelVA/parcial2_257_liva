import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateProgramaDto, ProgramaArea } from './dto/create-programa.dto';
import { UpdateProgramaDto } from './dto/update-programa.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Programa } from './entities/programa.entity';
import { ILike, Repository } from 'typeorm';

@Injectable()
export class ProgramasService {
  constructor(
    @InjectRepository(Programa)
    private programasRepository: Repository<Programa>,
  ) {}
  async create(createProgramaDto: CreateProgramaDto): Promise<Programa> {
    let programa = await this.programasRepository.findOneBy({
      idnivelAcademico: createProgramaDto.idnivelAcademico,
      nombre: createProgramaDto.nombre,
    });
    if (programa) throw new ConflictException('El programa ya existe');

    programa = new Programa();
    Object.assign(programa, createProgramaDto);
    return this.programasRepository.save(programa);
  }

  async findAll(parametro?: string): Promise<Programa[]> {
    const whereCondition: any = {};

    if (parametro) {
      if (Object.values(ProgramaArea).includes(parametro as ProgramaArea)) {
        whereCondition.areaConocimiento = parametro;
      } else {
        whereCondition.nombre = ILike(`%${parametro}%`);
      }
    }
    return this.programasRepository.find({
      where: { nombre: ILike(`%${parametro ?? ''}%`) },
      relations: { nivelAcademico: true },
      select: {
        id: true,
        nombre: true,
        descripcion: true,
        version: true,
        duracionMeses: true,
        costo: true,
        fechaInicio: true,
        estado: true,
        areaConocimiento: true,
        nivelAcademico: { id: true, nombre: true },
      },
      order: { nombre: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Programa> {
    const programa = await this.programasRepository.findOne({
      where: { id },
      relations: { nivelAcademico: true },
    });
    if (!programa) throw new NotFoundException('El programa no existe');
    return programa;
  }
  async update(
    id: number,
    updateProgramaDto: UpdateProgramaDto,
  ): Promise<Programa> {
    const programa = await this.findOne(id);
    Object.assign(programa, updateProgramaDto);
    return this.programasRepository.save(programa);
  }
  async remove(id: number): Promise<Programa> {
    const programa = await this.findOne(id);
    return this.programasRepository.softRemove(programa);
  }
}
