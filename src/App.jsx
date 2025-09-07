import React from "react";
import ReactDOM from "react-dom/client";
import Card from "./component/Card";
import Header from "./component/Header";
import products from "./utils/dummy";
import Footer from "./component/Footer";

// 1. Header 2. Main Card 3. Footer

function App(){
    return(

    <>
    <div>
        <Header/>
    </div>
    
    
    <div id="card-container" className="flex flex-wrap gap-5 justify-center pt-30 pb-10">
    {
        products.map((value,index)=>{
            return <Card key={index} Cloth={value.Cloth} Offer={value.Offer} Img={value.Img}/>
        })
    }

    </div>

    <div>
        <Footer/>
    </div>
    
    </>
    )
}

// Render
const root=document.getElementById('root');
const Rootreact=ReactDOM.createRoot(root);
Rootreact.render(<App/>)