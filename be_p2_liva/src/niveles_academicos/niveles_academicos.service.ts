import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateNivelesAcademicoDto } from './dto/create-niveles_academico.dto';
import { UpdateNivelesAcademicoDto } from './dto/update-niveles_academico.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { NivelesAcademico } from './entities/niveles_academico.entity';
import { Repository } from 'typeorm';

@Injectable()
export class NivelesAcademicosService {
   constructor(@InjectRepository(NivelesAcademico) private nivelesAcademicosRepository: Repository<NivelesAcademico>) {}

 async create(createNivelesAcademicoDto: CreateNivelesAcademicoDto): Promise<NivelesAcademico> {
   let nivelAcademico = await this.nivelesAcademicosRepository.findOneBy({
      nombre: createNivelesAcademicoDto.nombre.trim(),
      descripcion: createNivelesAcademicoDto.descripcion.trim(),
    });
    if (nivelAcademico) throw new ConflictException('El nivel academico ya existe');

    nivelAcademico = new NivelesAcademico();
    Object.assign(nivelAcademico, createNivelesAcademicoDto);
    return this.nivelesAcademicosRepository.save(nivelAcademico);
  }


  async findAll(): Promise<NivelesAcademico[]> {
    return this.nivelesAcademicosRepository.find({ order: { nombre: 'ASC' } });
  }

  async findOne(id: number): Promise<NivelesAcademico> {
    const nivelAcademico = await this.nivelesAcademicosRepository.findOneBy({ id });
    if (!nivelAcademico) throw new NotFoundException('El nivel academico no existe');
    return nivelAcademico;
  }


  async update(id: number, updateArtistaDto: UpdateNivelesAcademicoDto): Promise<NivelesAcademico> {
    const nivelAcademico = await this.findOne(id);
    Object.assign(nivelAcademico, updateArtistaDto);
    return this.nivelesAcademicosRepository.save(nivelAcademico);
  }

 async remove(id: number): Promise<NivelesAcademico> {
    const nivelAcademico = await this.findOne(id);
    return this.nivelesAcademicosRepository.softRemove(nivelAcademico);
  }
}
