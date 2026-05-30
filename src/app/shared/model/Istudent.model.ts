



export interface Istu{
    stdId: number;
    fname: string;
    lname: string;
    contact: number;
    email: string;
}

export interface Ires<T>{
    msg  : string,
    data : Istu
}