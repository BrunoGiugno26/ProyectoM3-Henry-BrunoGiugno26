export interface UserRegisterDTO{
    name:string,
    nDni:string,
    email:string,
    birthdate:Date
    username:string,
    password:string,
}
export interface UserLoginDTO{
    username: string,
    password: string
}

export interface UserDTO{
    id: number,
    name: string,
    email: string
}