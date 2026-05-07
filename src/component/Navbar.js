function Navbar()
{
  return(
     <div className="navbar">
        <div className="navbar__s1">
            <h1 className="navbar__s1-title">Udemy</h1>
        </div>
        <div class="navbar__s2">

      
            <i className="fa-solid fa-magnifying-glass" style={{color: "rgb(0, 0, 0)"}}></i>
            <input type="text" placeholder="Search for Anything here" />

        </div>
        <div className="navbar__s3">
            <p>Courses</p>
            <p>My Learing</p>
            <i className="fa-solid fa-cart-shopping" style={{color: "rgb(0, 0, 0)"}}></i>
            <i className="fa-solid fa-bell" style={{color: "rgb(0, 0, 0)"}}></i>
            <i className="fa-solid fa-user" style={{color: "rgb(0, 0, 0)"}}></i>
        </div>
    </div>
  )
}

export default Navbar;