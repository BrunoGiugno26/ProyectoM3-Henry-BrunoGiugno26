import { Request, Response, Router } from "express";
import { getUsersControllers, getUserByIdController,registerUserController,LoginUserController } from "../controllers/usersController";
import { UserRegisterDTO, UserLoginDTO } from "../dtos/UserDTO";

const userRouter: Router = Router()

userRouter.get("/", (req:Request, res:Response): Promise<void> => getUsersControllers(req,res))
userRouter.get("/:id", (req:Request<{id: string}>, res:Response): Promise<void> => getUserByIdController(req,res))
userRouter.post("/register", (req:Request< unknown , unknown, UserRegisterDTO>, res:Response) => registerUserController(req,res))
userRouter.post("/login", (req:Request< unknown , unknown, UserLoginDTO>, res:Response) => LoginUserController(req,res))

export default userRouter   

