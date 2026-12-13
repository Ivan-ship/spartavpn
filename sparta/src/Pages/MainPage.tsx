import './MainPage.css'
import remove from '../assets/remove.png'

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

                <span className='date-over'>
                    <p>Дата окончания</p>
                    <span id='date-over'>6 января 2027</span>
                    <span className='remove-subscribe'>
                        <img src={remove}></img>
                        <div className='remove-subscribe-text'>
                            <h2>Продлить подписку</h2>
                            <p>Выбрать срок и оплатить</p>
                    </div>
                    </span>
                </span>
            </div>
        </div>
    )
}

export default MainPage