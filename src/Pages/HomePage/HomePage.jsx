import './Homepage.css'
const HomePage = () => {
    return(
        <div className="container box">
            <div className="profile-picture">
                <img src="./profile.png" alt="img..."/>
            </div>
            <div className="profile-description">
                <p className='fw-bold text-secondary p-1'>Hello,I'm</p>
                <h1>Vijaylaxmi S Marapur</h1>
                <h3>Full stack developer</h3>
                <div className="buttons">
                    <button type="button" className='btn btn-secondary'>Download cv</button>
                    <button type="button" className='btn btn-secondary'>Contact info</button>
                </div>
            </div>
        </div>
    )
}
export default HomePage;