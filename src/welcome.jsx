const Welcome=(prop,mob)=>{
    console.log(prop,mob)
    return(
        <h1>
          hello, {prop.key_name} and mobile number is {prop.mobile}
        </h1>
    )
}

export default Welcome;