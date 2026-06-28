import { useEffect, useState } from "react";
import styles from "./AutoComplete.module.css";

const AutoComplete = () => {

    
    const [input, setInput] = useState("");
    const [result, setResult] = useState([]);
    const [showResult , setShowResult] = useState(false);
    const [cache, setCache] = useState({});

    
    
    const fetchdata = async () => {
        
        if(cache[input]){
            setResult(cache[input]);
            return;
        }

        const data = await fetch("https://dummyjson.com/recipes/search?q="+ input);
        const json = await data.json();
        setResult(json?.recipes);
        setCache((prev)=>({...prev,[input]: json?.recipes}))
    }
     
     useEffect(()=>{
        const timer = setTimeout(fetchdata, 300);    
        return ()=>{
            clearTimeout(timer);
        };
     },[input])

    return (
        <div className={styles.Auto}>
            <h1>AutoComplete Search Bar</h1>
            <div>
                <input type="text" className={styles.searchbar}
                    value={input}
                    onChange={(e) => setInput(e.target.value)} 
                    onFocus={()=> setShowResult(true)}
                    onBlur={()=> setShowResult(false)}
                    />
            </div>
            {showResult &&(
            <div className={styles["results-cont"]}>
               {result.map((r) => (
                <span  className={styles.results} key={r.id}>
                {r.name}
               </span>
            ))}
            </div>
            )}
        </div>
    )

}

export default AutoComplete;