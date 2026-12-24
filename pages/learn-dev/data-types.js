import React, {useEffect} from 'react';

function Variables(props) {

    useEffect(() => {
        if (typeof window !== 'undefined') {



            // Numbers:
            let length = 16;
            let weight = 7.5;

            console.log('length', typeof length);
            console.log('weight', typeof weight);

            // Strings:
            let color = "Yellow";

            console.log('color', typeof color);

            // Booleans
            let x = true;
            let y = false;

            console.log('x', typeof x);

            // Object:
            const firstName = 'john';
            const lastName = 'Doe';
            let person = {firstName: "John", lastName: "hello", age: ["Saab", "Volvo", "BMW"]};
            console.log(person, typeof person.firstName);

            person.lastName = 'new';

            // Array object:
            const cars = ["Saab", "Volvo", "BMW"];

            console.log('cars', typeof cars);
            document.getElementById('demo1').innerHTML = firstName;


        }
    }, []);






    return (
        <React.Fragment>
            <div className="vh-100 d-flex align-items-center justify-content-center">
                <div className="">


                    <h1 className="">Variables</h1>
                    <h3 id='demo'>hello</h3>
                    <h3 id='demo1'></h3>


                </div>

            </div>
        </React.Fragment>
    );
}

export default Variables;