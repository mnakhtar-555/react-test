export const EventHandling = () => {

    // function handleButtonClick() {
    //     alert( "Hello, I am from onClick Event!");
    // }
    const handleButtonClick = (event) => {
        console.log(event);
        alert( "Heloo, I am onClick Event! " );
    }

    return(
        <>
            <button onClick={handleButtonClick} >Click Me</button>
            <button onClick={(event)=>handleButtonClick(event)} >Click Me 2</button>
        </>
    );
}