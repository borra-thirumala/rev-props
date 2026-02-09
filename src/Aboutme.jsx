export const Bio=(val)=>{

    //performing destructuring
    // const [key_name,key_mob,key_city,key_age]={val}
    console.log(val)
    return(
        <>
        <h1>{val.key_name}</h1>
        <h1>{val.key_mob}</h1>
         <h1>{val.key_city}</h1>
        <h1>{val.key_age}</h1>
        </>
    )
}