import styles from "./Profile.module.css"

const Profile = ({ data,setData ,errors }) => {

    const { name, email, age } = data;

    const handleChange =(e, item)=>{
       setData((prevState)=>({
        ...prevState,
        [item]: e.target.value,
       }));
    }

    return (
        <div>
            <h1>Profile</h1>
            <label>Name:</label>
            <input type="text" placeholder="name" value={name} onChange={(e)=>handleChange(e, "name")}/>
             {errors.name && <span className={styles.error}>{errors.name}</span>}
            <label>Age:</label>
            <input type="number" placeholder="age" value={age} onChange={(e)=>handleChange(e,"age")}/><br/><br/>
             {errors.age && <span className="error">{errors.age}</span>}
            <label>Email:</label>
            <input type="email" placeholder="email" value={email} onChange={(e)=>handleChange(e,"email")} />
             {errors.email && <span className="error">{errors.email}</span>}
        </div>
    );
}
export default Profile