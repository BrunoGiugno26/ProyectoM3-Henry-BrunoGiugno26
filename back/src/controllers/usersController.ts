import { Request, Response } from 'express';
import { UserRegisterDTO } from '../dtos/UserDTO';
import { createUser, getUserByIdService, getUsersService } from '../services/userService';

export const getUsersController = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await getUsersService();
    res.status(200).json({
      msg: 'Obtener el listado de todos los usuarios',
      data: users,
    });
  } catch (error: unknown) {
    console.error(error);
    let errorMessage = 'Error desconocido';
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    res.status(500).json({
      msg: 'Ocurrió un error',
      error: errorMessage,
    });
  }
};

export const getUserByIdController = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const user = await getUserByIdService(parseInt(id));
    res.status(200).json({
      msg: 'Obtener el detalle de un usuario específico',
      data: user,
    });
  } catch (error: unknown) {
    console.error(error);
    let errorMessage = 'Error desconocido';
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    res.status(500).json({
      msg: 'Ocurrió un error',
      error: errorMessage,
    });
  }
};

export const registerUserController = async (
  req: Request<unknown, unknown, UserRegisterDTO>,
  res: Response
): Promise<void> => {
  try {
    const newUser = await createUser(req.body);
    res.status(201).json({
      msg: 'Usuario registrado exitosamente',
      data: newUser,
    });
  } catch (error: unknown) {
    console.error(error);
    let errorMessage = 'Error desconocido';
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    res.status(500).json({
      msg: 'Ocurrió un error',
      error: errorMessage,
    });
  }
};

// No implementamos loginUserController por ahora