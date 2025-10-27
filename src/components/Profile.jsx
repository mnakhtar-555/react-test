export default function Profile() {
    return(
        <div>
            <h1>Profile Card Challange</h1>
            <ProfileCard 
            name="Alice"
            age={23}
            greeting={
                <div>
                    <strong>Hi Alice! have wonderfull day.</strong>
                </div>
            }
            >
                <p>Hobbies: reading, hiking</p>
                <button>Contact</button>
            </ProfileCard>
            
            <ProfileCard 
            name="Bob"
            age={25}
            greeting={
                <div>
                    <strong>Hello Bob! good morning.</strong>
                </div>
            }
            >
                <p>Hobbies: Gaming, Coocking</p>
                <button>Contact</button>
            </ProfileCard>

        </div>
    );
}

function ProfileCard( Props ){
    const {name, age, greeting, children} = Props;
    return(
        <>
            <h2>Name: {name}</h2>
            <p>Age: {age}</p>
            <p>Greeting: {greeting}</p>
            <div>{children}</div>
        </>
    );
}