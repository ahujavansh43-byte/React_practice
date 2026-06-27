import styles from "./Pagination.module.css";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard/ProductCard";


const PAGE_SIZE = 10;

const Pagination = () => {

    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);

    const fetchdata = async () => {
        const data = await fetch("https://dummyjson.com/products?limit=500");
        const json = await data.json();
        setProducts(json.products);
    }


    useEffect(() => {
        fetchdata();
    }, []);

    const totalProducts = products.length;
    const noOfPages = Math.ceil(totalProducts / PAGE_SIZE);
    const start = currentPage * PAGE_SIZE;
    const end = start + PAGE_SIZE;


    const handlePageChange = (n) => {
        setCurrentPage(n);
    };

    const goTonext = () => {
        setCurrentPage((prev) => prev + 1)
    }
    const goToprev = () => {
        setCurrentPage((prev) => prev - 1)
    }


    return !products.length ? (<h1>No Products found</h1>) : (
        <div className={styles.pagination}>
            <h1>Pagination</h1>
            <div className={styles.productcont}>
                {products.slice(start, end).map((p) => (<ProductCard key={p.id} image={p.thumbnail} title={p.title} />))}
            </div>
            <div className={styles.paginationcont}>
                <button disabled={currentPage === 0} className={styles.arrow} onClick={goToprev}>←</button>
                {[...Array(noOfPages).keys()].map((n) => (
                    <button className={`${styles.pagenum} ${n === currentPage ? styles.active : ""
                        }`} key={n} onClick={() => handlePageChange(n)}>{n}</button>
                ))}
                <button disabled={currentPage === noOfPages} className={styles.arrow} onClick={goTonext}>→</button>
            </div>



        </div>)
}

export default Pagination;