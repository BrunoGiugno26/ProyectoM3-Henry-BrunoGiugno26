
import { PORT } from "./config/envs";
import server from "./server"

server.listen(PORT,() => {
    console.log(`El servidor esta escuchando en ${PORT}`)
})