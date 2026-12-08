import { Controller, Delete, Get, Post, Put } from "@nestjs/common";
import { UsuarioService } from "./usuario.service.js";

@Controller()
export class UsuarioController{

    // Inyeccion de dependencias
    constructor(private userService: UsuarioService){
    }

    @Get("/usuario")
    funListar(){
        return this.userService.listar()
    }

    @Post("/usuario")
    funGuardar(){
        return this.userService.guardar()
    }

    @Get("/usuario/:id")
    funMostrar(){
        return this.userService.mostrar()
    }

    @Put("/usuario/:id")
    funModificar(){
        return this.userService.modificar()
    }

    @Delete("/usuario/:id")
    funEliminar(){
        return this.userService.eliminar()
    }

}