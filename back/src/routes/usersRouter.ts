import { Request, Response, Router } from 'express';
import {
    getUserByIdController,
    getUsersController,
    registerUserController,
} from '../controllers/usersController';
    import { UserRegisterDTO } from '../dtos/UserDTO'; 

const usersRouter = Router();

usersRouter.get('/', (req: Request, res: Response) => getUsersController(req, res));
usersRouter.get('/:id', (req: Request<{ id: string }>, res: Response) =>
    getUserByIdController(req, res),
);
usersRouter.post(
    '/register',
  (req: Request  <unknown, unknown, UserRegisterDTO> , res: Response) =>
    registerUserController(req, res),
);

export default usersRouter