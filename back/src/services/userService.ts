import { IUser } from '../interfaces/UserInterface';
import { UserDTO, UserRegisterDTO } from '../dtos/UserDTO';
import { crearCredencial } from './credentialService';

// Declaramos el array globalUsers e INICIALIZAMOS con un array vacío
const globalUsers: IUser[] = [];
let identificador: number = 1; // Reiniciamos el identificador

export const getUsersService = async (): Promise<UserDTO[]> => {
  console.log('EN getUsersService - Contenido del array globalUsers:', globalUsers);
  return globalUsers.map(user => ({
    id: user.id,
    name: user.name,
    email: user.email,
  }));
};

export const getUserByIdService = async (id: number): Promise<UserDTO | undefined> => {
  const userFound: IUser | undefined = globalUsers.find(user => user.id === id);
  if (!userFound) throw new Error(`El usuario con id ${id} no fue encontrado`);
  const userDTO: UserDTO = {
    id: userFound.id,
    name: userFound.name,
    email: userFound.email,
  };
  return userDTO;
};

export const createUser = async (userRegisterDTO: UserRegisterDTO): Promise<UserDTO> => {
  const credentialsId = await crearCredencial(userRegisterDTO.username, userRegisterDTO.password);

  const newUser: IUser = {
    id: identificador,
    name: userRegisterDTO.name,
    email: userRegisterDTO.email,
    birthdate: userRegisterDTO.birthdate,
    nDni: userRegisterDTO.nDni,
    credentialsId: credentialsId,
  };

  console.log('Usuario creado:', newUser);
  console.log('Array globalUsers antes de push:', [...globalUsers]);
  globalUsers.push(newUser);
  console.log('Array globalUsers después de push:', [...globalUsers]);
  identificador++;

  const userDTO: UserDTO = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
  };
  return userDTO;
};