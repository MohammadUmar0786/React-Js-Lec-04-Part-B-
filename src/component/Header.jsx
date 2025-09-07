function Header(){

    return(
    <div className="flex justify-center h-100% fixed top-0 left-0 w-full bg-white z-50" >
        <img src="https://i.pinimg.com/736x/68/6d/c5/686dc532a1d5ba6a70057b87815eb929.jpg" className="w-20 h-20 mr-15 hover:cursor-pointer"></img>

        <div className="mr-25">
        <button className="btn">Men</button>
        <button className="btn">Women</button>
        <button className="btn">Kids</button>
        <button className="btn">Home</button>
        <button className="btn">Beauty</button>
        <button className="btn">GENZ</button>
        <button className="btn">Studio</button>
        </div>

        <input placeholder="Search for products,brands and more" className=" w-90 h-10 mr-25 mt-6 bg-gray-100 p-5"></input>

        <div>
        <button className="btn">Profile</button>
        <button className="btn">Wishlist</button>
        <button className="btn">Bag</button>
        </div>

    </div>
    )
}

export default Header;