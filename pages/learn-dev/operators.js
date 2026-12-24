import React, {useEffect} from 'react';

function Variables(props) {

    useEffect(() => {
        if (typeof window !== 'undefined') {
            let x = 5;
            let y = 6;
            document.getElementById("demo").innerHTML = x + y;
            document.getElementById("demo1").innerHTML = x - y;
            document.getElementById("demo2").innerHTML = x * y;
            document.getElementById("demo3").innerHTML = x % y;
            document.getElementById("demo4").innerHTML = x > y;
        }
    }, []);


    return (
        <div>
            <div className="vh-100 d-flex align-items-center justify-content-center">
                <div className="">


                    <h1 className="">Variables</h1>
                    <h3 id='demo'></h3>
                    <h3 id='demo1'></h3>
                    <h3 id='demo2'></h3>
                    <h3 id='demo3'></h3>
                    <h3 id='demo4'></h3>
                    <h3 id='demo5'></h3>
                    <h3 id='demo6'></h3>


                </div>

            </div>
        </div>
    );
}

export default Variables;