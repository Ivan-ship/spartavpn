import './MainPage.css'

function MainPage(){
    return(
        <div className="app-wrapper">
            <div className="container-main">
                <span className='about-user'>
                    <div className="user-icon">
                        <img src={null} alt=""/>
                    </div>

                    <div className="user-info">
                        <p>Имя</p>
                        <a href='#'>@username</a>
                    </div>
                </span>
            </div>
        </div>
    )
}

export default MainPage