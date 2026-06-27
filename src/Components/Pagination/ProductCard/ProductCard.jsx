import  styles from "./ProductCard.module.css"

const ProductCard = ({ image, title }) => {
    return (
        <div className={styles.productcard}>
            <img src={image} alt="title" className={styles.img} />
            <span>{title}</span>
        </div>

    )
}

export default ProductCard;