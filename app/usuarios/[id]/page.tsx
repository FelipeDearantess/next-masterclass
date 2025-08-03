interface UsuariosProps{
    params:Promise<{id:string}>
}

const  Usuario = async ({params} : UsuariosProps) => {
    const{id} =await params;
    return ( 
        <div>
            <h1>
                ususario com ID{id}
            </h1>
        </div>

     );
}
 
export default Usuario ;