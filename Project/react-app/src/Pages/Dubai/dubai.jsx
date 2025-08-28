import CharCreator from "../../utils/charCreator"
import DiagramCreator from "../../utils/diagramCreator"
import "./dubai.css"
import {charOne,charTwo, pieOne, pieThird, pieTwo} from "../../utils/charsInfo"
import PieCreator from "../../utils/pieCreator"
import { useState } from "react"
function Dubai(){
    const [activeRange, setActiveRange] = useState("1W")
    const [activeMarket, setActiveMarket] = useState ("All")
    return (
        <div className="dubai">
            <h1 className="">Market Insights</h1>
                <div className="firstCont">
                    <div className="inerCont">
                        <p>Select Date Range</p>
                        <div className="dataRange">
                            {["1W", "1M", "3M", "6M", "1Y", "2Y"].map(range => (
                                <p 
                                    key={range}
                                    onClick={() => setActiveRange(range)}
                                    className={activeRange === range ? "activeRange" : "range"}
                                >
                                    {range}
                                </p>
                                ))}
                        </div>
                    </div>
                    <div className="inerCont">
                        <p>Select Market</p>
                        <div className="selectMark">
                            <p className={activeMarket == "All" ? "activeRange" : "range"} onClick={()=>setActiveMarket("All")}>All</p>
                            <p className={activeMarket == "Primary" ? "activeRange" : "range"} onClick={()=>setActiveMarket("Primary")}>Primary</p>
                            <p className={activeMarket == "Secondary" ? "activeRange" : "range"} onClick={()=>setActiveMarket("Secondary")}>Secondary</p>
                        </div>
                    </div>
                </div>
                <div className="secondCont">
                    <div className="infoCont">
                        <p className="infoContStat">379B</p>
                        <span>Sales Value</span>
                        <div className="yoy">
                            <p>50%</p>
                            <p>YoY Change</p>
                        </div>
                    </div>
                    <div className="infoCont">
                        <p className="infoContStat">123.7K</p>
                        <span>Sales Volume</span>
                        <div className="yoy"> 
                            <p>34%</p>
                            <p>YoY Change</p>
                        </div>
                    </div><div className="infoCont">
                        <p className="infoContStat">1.4K</p>
                        <span>Price per sqft</span>
                        <div className="yoy">
                            <p>13%</p>
                            <p>YoY Change</p>
                        </div>
                    </div>
                </div>
                <div className="thirdCont">
                    <div className="charts">
                        <div className="chartHeader">
                            <p className="leftTitle">2023 VS 2024</p>
                            <div className="centerTitle">
                                <p className="redDot">2023</p>
                                <p className="greenDot">2024</p> 
                            </div>
                        </div>
                        <CharCreator chart={charOne} nameOne ="2023" nameTwo = "2024"/>
                        <div className="inputs">
                            <div className="checkVal">
                                <input checked={"sales"} name="sales" id="value" type="radio" className="custom-radio" />
                                <label htmlFor="value">Sales Value</label>
                            </div>
                             <div className="checkVal">
                                <input name="sales" id="volume" type="radio" className="custom-radio" />
                                <label htmlFor="volume">Sales Volume</label>
                            </div>
                        </div>        
                    </div>
                    <div className="pie">
                        <PieCreator data={pieOne}/>
                    </div>
                </div>
                <div className="thirdCont">
                    <div className="charts">
                        <div className="chartHeader">
                            <p className="leftTitle">Top 10 Trending Locations</p>
                            <div className="centerTitle">
                           
                            </div>
                        </div>
                        <DiagramCreator data={charTwo} color="#289991"/>
                        <div className="inputs">
                            <div className="checkVal">
                                <input checked={"salesLoc"} name="salesLoc" id="valueLoc" type="radio" className="custom-radio" />
                                <label htmlFor="valueLoc">Sales Value</label>
                            </div>
                             <div className="checkVal">
                                <input name="salesLoc" id="volumeLoc" type="radio" className="custom-radio" />
                                <label htmlFor="volumeLoc">Sales Volume</label>
                            </div>
                        </div>        
                    </div>
                    <div className="pie">
                        <PieCreator data={pieTwo}/>
                    </div>
                </div>
                 <div className="thirdCont">
                    <div className="charts">
                        <div className="chartHeader">
                            <p className="leftTitle">Top 10 Trending Projects</p>
                            <div className="centerTitle">
                             
                            </div>
                        </div>
                        <DiagramCreator data={charTwo} color="#D12D34"/>
                        <div className="inputs">
                            <div className="checkVal">
                                <input checked={"salesProj"} name="salesProj" id="valueProj" type="radio" className="custom-radio" />
                                <label htmlFor="valueProj">Sales Value</label>
                            </div>
                             <div className="checkVal">
                                <input name="salesProj" id="volumeProj" type="radio" className="custom-radio" />
                                <label htmlFor="volumeProj">Sales Volume</label>
                            </div>
                        </div>        
                    </div>
                    <div className="pie">
                        <PieCreator data={pieThird} columns={4}/>
                    </div>
                </div>

        </div>
    )
}
export default Dubai