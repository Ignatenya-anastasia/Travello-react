import style from '../App.module.scss'
function InfoCardCategory({img, title, description}){
    return(
        <div className={style['category-block']}>
            <img src={img}/>
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    )
}

export default InfoCardCategory;