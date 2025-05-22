import { CredentialModel } from "../config/dataSource";
import { Credential } from "../entities/Credential.Entity";
import bcrypt from "bcryptjs";
import { CustomError } from "../utils/customError";
import { EntityManager } from "typeorm";

const crypPass = async (text: string): Promise<string> => {
    const saltRounds = 10;
    const hash = await bcrypt.hash(text, saltRounds);
    return hash;
}

const checkUserExist = async (username:string): Promise<void> => {
    const usernameFound: Credential |  null = await CredentialModel.findOne({
        where: {
            username
        }
    })
    if (usernameFound) throw Error(`El usuario con username ${username} ya existe, intente con otro nombre de usuario`)
}

export const checkUserCredentials = async (username: string, password: string): Promise<Credential> => {
    const CredentialFound: Credential |  null = await CredentialModel.findOne({
        where: {
            username
        }
    })
    if (!CredentialFound){ 
        throw new CustomError(400, 'Credenciales incorrectas');
    }
    const coincide = await bcrypt.compare(password, CredentialFound.password);
    if (coincide) {
        return CredentialFound;
    } else {
        throw new CustomError(400, 'Credenciales incorrectas');
    }
}

export const getCredentialService = async (entityManager: EntityManager, username:string, password:string): Promise <Credential> =>{
    await checkUserExist(username)
    const hashedPassword = await crypPass(password);
    
    const newCredential =  entityManager.create(Credential, {
    username,
    password:hashedPassword
    })
    return await entityManager.save(newCredential)
}