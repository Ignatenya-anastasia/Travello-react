import style from '../App.module.scss';

function FooterNav({par, title}){
    return(
        <div className={style['footer-nav-menu-categories']}>
            <h2>{title}</h2>
            {par.map((el) => <p>{el}</p>)}
        </div>
    )
}
export default FooterNav;