import { ICredential } from "../interfaces/CredentialInterface"
import bcrypt from "bcryptjs"

const credentials : ICredential[] = [];

let identificador :number = 1;

const cryptPassword = async (text:string): Promise<string> => {
        const saltRounds = 10;
        const hash = bcrypt.hashSync(text,saltRounds);
        return hash;
};

const checkUserExist = (username: string): void => {
    const usernameFound: ICredential | undefined = credentials.find(cred => cred.username === username);
    if (usernameFound) throw new Error(`El usuario con username ${username} ya existe, intente con otro nombre de usuario`);
};

export const crearCredencial = async (username: string, password: string): Promise<number> => {
    checkUserExist(username);
    const hashedPassword = await cryptPassword(password);
    const credential: ICredential = {
    id: identificador,
    username,
    password: hashedPassword
};
credentials.push(credential);
    identificador++;
    return credential.id;
};

export const validarCredencial = async (username: string, password: string): Promise<number | undefined> => {
    const usernameFound: ICredential | undefined = credentials.find(cred => cred.username === username);
    if (!usernameFound) return undefined;
    const passwordMatch = bcrypt.compareSync(password, usernameFound.password);
    if (passwordMatch) return usernameFound.id;
    return undefined;
};