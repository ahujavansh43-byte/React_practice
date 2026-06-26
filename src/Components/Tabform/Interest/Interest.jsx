import styles from "./Interest.module.css";

const Interest=({data,setData,errors})=>{
     
    const {interests}= data;

    const handleChange =(e, name)=>{
        setData((prevState)=>({...prevState, 
            interests: e.target.checked? [...prevState.interests,e.target.name]:prevState.interests.filter((i)=> i!== e.target.name),
        }));
    };

    return(
    <div>
    <div>
        <label>
            <input type="checkbox" name="coding" checked={interests.includes("coding")} onChange={handleChange}/>
            Coding
        </label>

    </div>
    <div>
        <label>
            <input type="checkbox" name="music" checked={interests.includes("music")} onChange={handleChange}/>
            Music
        </label>

    </div>
    <div>
        <label>
            <input type="checkbox" name="js" checked={interests.includes("js")} onChange={handleChange}/>
            JavaScript
        </label>

    </div>
    {errors.interests && <span className="error">{errors.interests}</span>}
    </div>


    );
}
export default Interest