import React, { use } from 'react';
import Country from '../Country/Country';

// Data fetch section : fetch korar jonno rest countries er link ta programming hero er repository te React world on the go name e save kora ace.
const promiseData =
    fetch("https://openapi.programming-hero.com/api/all")
        .then(res => res.json())


const Countries = () => {
    const promiseResult = use(promiseData)
    const promiseFinalResult = promiseResult.countries;
    console.log(promiseFinalResult)
    return (

        <div>

            <b>Total Country : </b> {promiseResult.length}

            <div className='layout'>
                {
                    promiseFinalResult.map(country => <Country country={country}></Country>)
                }
            </div>

        </div>
    );
};

export default Countries;