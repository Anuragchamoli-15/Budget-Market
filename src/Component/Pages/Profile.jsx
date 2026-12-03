function Profile(){
    return(
        <>
         <div>
            <div>
                <img src="" alt="" />
            </div>
            <div>
                <h1>{"User" + crypto.randomUUID().slice(0,6) }</h1>
            </div>
         </div>
         
        </>
    )
} 
export default Profile