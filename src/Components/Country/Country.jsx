import React from 'react';

const Country = ({ country }) => {
    const { name, capital, area, population, region, flags } = country;
    console.log(country)
    return (
        <>
            <div className='county-style'>
                <b>Name : </b> {name.common} <br />
                <b>Capital : </b> {capital.capital} <br />
                <b>Area : </b> {area.area} <br />
                <b>Population : </b> {population.population} <br />
                <b>Region : </b> {region.region} <br /><br />
                <img src={flags.flags.png} alt="" />
            </div><br />
        </>
    );
};

export default Country;