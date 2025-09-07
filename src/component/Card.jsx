
function Card(props){

    return(
    <div id="card" className="border-2 text-center">
    <img src= {props.Img} className="w-50 h-60 p-2 rounded-2xl"></img>
    <div className="p-2">
        <h2 className="text-lg font-semibold">{props.Cloth}</h2>
        <h1 className="text-2xl font-extrabold">{props.Offer}</h1>
        <h2 className="text-lg font-semibold">Shop now</h2>
    </div>
    </div>
    )
}

export default Card;
