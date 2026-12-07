import React from 'react'

const Services = ({icon,title,desc}) => {
    return (
        <>

            <div className="cards_service">
                {icon}
                <h1>{title}</h1>
                <p>{desc}</p>
            </div>

        </>
    )
}

export default Services