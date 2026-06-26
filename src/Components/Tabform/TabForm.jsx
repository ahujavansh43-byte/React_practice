import { Component, useState } from "react"
import Interest from "./Interest/Interest"
import Profile from "./Profile/Profile";
import Setting from "./Setting/Setting";
import styles from "./TabForm.module.css"

const TabForm=()=>{

    const [data,setData] = useState({
        name:"vansh",
        age: "19",
        email:"vansh@gmail.com",
        interests:["music","coding"],
        theme:"dark",
    });


    const [activeTab ,setActiveTab]= useState(0);
    const tabs =[
        {
            name: "Profile",
            component: Profile,
            validate: ()=>{
                const err ={};
                if(!data.name || data.name.length<2){
                    err.name = "Name is not valid"
                }
                if(!data.age || data.age<18){
                    err.age = "Age is not valid"
                }
                if(!data.email || data.email.length<2){
                    err.email = "Email is not valid"
                }

                setErrors(err);
                return err.name || err.age || err.email?false: true;
            }
        },
        {
            name: "Interest",
            component: Interest,
            validate: ()=>{
                const err={};
                if(data.interests.length<1){
                    err.interests ="Select atleast one interest"
                }
                setErrors(err);
                return err.interests? false:true;
            }
        },
        {
            name: "Setting",
            component: Setting,
            validate:()=>{
                return true;
            },
        },     
];

const [errors, setErrors] = useState({
    
});

const ActiveTabComponent = tabs[activeTab].component;

const handleNextClick = ()=>{
    if(tabs[activeTab].validate()){
    setActiveTab((prev)=>prev+1);
}
}
const handlePrevClick = ()=>{
     if(tabs[activeTab].validate()){
    setActiveTab((prev)=>prev+1);
}
    setActiveTab((prev)=>prev-1)
}
const handleSubmitClick = ()=>{
     if(tabs[activeTab].validate()){
    
}
    console.log("submit")
}

return(
    <div>
       <div className={styles["heading-cont"]}>
        {tabs.map((t,index)=>(<div key={index} className={styles.heading} onClick={()=> tabs[activeTab].validate()&&setActiveTab(index)}>{t.name}</div>))}
        </div> 
        <div className={styles["tab-body"]}>
            <ActiveTabComponent data={data} setData={setData} errors={errors}/>
        </div>
        <div>
            {activeTab >0 &&<button onClick={handlePrevClick}>Prev</button>}
            {activeTab <tabs.length-1 &&<button onClick={handleNextClick}>Next</button>}
            {activeTab === tabs.length-1 &&<button onClick={handleSubmitClick}>Submit</button>}
    </div>
    </div>
)



}
export default TabForm