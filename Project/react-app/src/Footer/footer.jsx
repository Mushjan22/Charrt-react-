 import "./footer.css"
 import message from "../assets/message.svg"
 import vector from "../assets/Vector.svg"
 import logofoot from "../assets/logofoot.svg"
 import { userHistory } from "./history"
 function Footer(){
    return <>
        <div className="footer">
            <h1>Top 10 Trending Locations and Sales History - 
               Last 30 Days </h1>
            <div className="ratings">
                {userHistory.map((item)=> {
                    return(
                        <div key={item.id} className="userInfo">
                            <img className="userImg" src={`/users/${item.name.split(" ")[0]}.png`} alt={item.name} />
                            <img className="messIcon" src={message} alt="send" />
                            <p className="userText">{item.name} <span className="userRate">({item.rating})</span></p>
                            <div className="progress">
                                <img src={vector} alt="up" />
                                <p>+{item.info}% in {item.day}Y</p>
                            </div>
                        </div>
                )
                })}
               
                
               
            </div>
            <div className="footerLogo">
                <img src={logofoot} alt="logo" />
                <p>© 2023 Broker Terminal, Inc.</p>

            </div>
        </div>
    </>
}
export default Footer