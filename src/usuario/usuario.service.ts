import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Usuario } from "./entities/usuario.entity.js";
import { Repository } from "typeorm";

@Injectable()
export class UsuarioService{

    constructor(
        @InjectRepository(Usuario)
        private userRepository: Repository<Usuario>
    ){}

    async listar(){
        const listaUsuarios = await this.userRepository.find()
        return listaUsuarios;
    }

    guardar(datos: any){
        const usuario = this.userRepository.create(datos);

        return this.userRepository.save(usuario);
    }

    async mostrar(id: number){
        const usaurio = await this.userRepository.findOne({where: {id}})
        return usaurio;
    }
    
    async modificar(id: number, datos: any){
        // let user = await this.userRepository.findOne({where: {id}})
        // Object.assign(user, datos)
        // return await this.userRepository.save(user);
    }
    eliminar(id: number){
        return "Eliminarn Usuario desde Servicio";
    }

}