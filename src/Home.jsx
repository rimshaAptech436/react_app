import './Home.css'

function Home(props) {
    let cardStyle = {
        height: '200px',
        width: '290px'
    }

    let card = {
        width: '300px',
        height: '400px',
        border: '1px solid black',
        margin: '20px'
    }

    return (

        <>
            <div className="card" style={card}>

                <img style={cardStyle} src={props.img} alt="" />
                <h1 className='card-heading'>{props.name}</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae fugit dolore dignissimos illum animi veritatis ipsa officiis architecto inventore nobis!
                </p>
                <button>Add To Cart</button>
            </div>
        </>
    )
}

export default Home


// components two types
// static
// dynamic

// props 
// Dynamic data handling 

// Iaas
// Saas
// Paas 