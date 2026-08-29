import styles from "./styles.module.css"

function Card({ image, title, quantity, children }) {


    return (
        <div className={styles.container}>
            <img className={styles.poster} src={image} alt={title} />



            <div className={styles.content}>
                <h2 className={styles.title}>{title}</h2>
                <p className={styles.description}>{children}</p>
                <p className={styles.quantity}>Quantidade: {quantity} unidades.</p>
                <button className={styles.button}>Comprar agora</button>
            </div>
        </div>
    )











}

export default Card