export default async function docs({params}){
    const {id} = await params;
    return(
        <>
        Realtime Doc - {id}
        </>
    );
}