import { useState } from "react"

export default function ClonePage() {
    const [tabs,setTabs] = useState([{
        name:"All",
        icon:"https://cdn-icons-png.flaticon.com/512/2985/2985150.png"
    },{
        name:"Images",
      
    },{
        name:"Videos",
      
    },{
        name:"News",
      
    },{
        name:"Books",
      
    },{
        name:"Products",
      
    },
    {
        name:"Services",
      
    },
    {
        name:"Events",
      
    },
    {
        name:"Jobs",
      
    }])
  return (
    <div style={{}}>
        <div style={{flexDirection:"row",display:"flex",alignItems:"center",gap:26,backgroundColor:"rgb(157, 152, 152)",padding:'0 16px 0px 16px',height:32}}>
       {tabs.map((tab)=>( <div style={{flexDirection:"row",display:"flex",alignItems:"center",gap:6}}>
     <p style={{fontSize:14,fontWeight:600}}>{tab.name}</p>
       { tab.icon && <img    style={{width:16,height:16}}
        src={tab.icon}  />}
     </div>))}
     </div>
    </div>
  )
}