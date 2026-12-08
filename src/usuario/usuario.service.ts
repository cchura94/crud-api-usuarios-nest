import { Injectable } from "@nestjs/common";

@Injectable()
export class UsuarioService{

    listar(){
        return "Lista de Usuario desde Servicio";
    }

    guardar(){
        return "Guardar Usuario desde Servicio";
    }

    mostrar(){
        return "Mostrar Usuario desde Servicio";
    }
    modificar(){
        return "Modificar Usuario desde Servicio";
    }
    eliminar(){
        return "Eliminarn Usuario desde Servicio";
    }

}