import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (

    <nav class="navbar navbar-expand-lg bg-body-tertiary">
      <div class="container-fluid">
        <NavLink to='/' className='navbar-brand'>Vijaylaxmi</NavLink>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div class="navbar-nav">
            <NavLink to='project' className='nav-link'>projects</NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}
export default Navbar;

