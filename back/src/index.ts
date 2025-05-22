import { AppDataSource } from "./config/dataSource";
import { config } from "./config/envs";
import server  from "./server";

import "reflect-metadata"
AppDataSource.initialize()
.then(()=>{
    console.log("conexion a la base de datos con exito!");
    
server.listen(config.PORT,()=>{
console.log(`El servidor esta escuchando en el puerto ${config.PORT}`);
    })
}).catch((error)=>{
    console.log('error al contactar a la base de datos')
    console.log(error);
    
    
})