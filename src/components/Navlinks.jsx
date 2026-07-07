
const Navlinks = ({navLinks}) => {
  return (
    <>
      {navLinks.map(navLink => (
        <a key={navLink} href="#" className="bg-blue-500 px-3 py-2 rounded-lg text-white hover:bg-blue-600 transition">
          {navLink}
        </a>
      ))}
    </>
  )
}

export default Navlinks