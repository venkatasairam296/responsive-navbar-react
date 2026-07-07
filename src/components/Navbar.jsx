
const Navbar = () => {
  const navLinks = ["Home", "About Us", "Contact", "Blog"];

  
  return (
    <nav className="flex justify-">
      <h1>Navbar</h1>

      <div>
        {navLinks.map(navLink => <a href="#">{navLink}</a>)}
      </div>
    </nav>
  )
}

export default Navbar