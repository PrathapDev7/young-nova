import React, {useEffect} from 'react';

function Variables(props) {

    useEffect(() => {
        if (typeof window !== 'undefined') {

            const person = {
                name: "John",
                age: 30,
                city: "New York"
            };

            console.log(Object.keys(person));
            console.log(Object.values(person));

        }
    }, []);




    return (
        <div>
            <div className="vh-100 d-flex align-items-center justify-content-center">
                <div className="">

                    <h1 className="">Array</h1>
                    <h3 id='demo'></h3>

                </div>
            </div>
        </div>
    );
}

export default Variables;