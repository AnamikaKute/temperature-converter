import { useState } from "react";
import "./TemperatureConverter.css";
export default function TemperatureConverter() {
    const [degree, setDegree] = useState(0);
    const [unit, setUnit] = useState("C");
    const [convertunit, setConvertUnit] = useState("Fahrenheit");
    const [output, setOutput] = useState(32);
    const [outputUnit, setOutputUnit] = useState("°F");

    function handleDegreeChange(event) {
        setDegree(event.target.value);
    }
    function handleUnitChange(event) {
        setUnit(event.target.value);

        if (event.target.value === "C") {
            setConvertUnit("C");
            setOutputUnit("Fahrenheit");
        } else {
            setConvertUnit("Celsius");
        }
    }
    function handleConvertInUnitChange(event) {
        setConvertUnit(event.target.value);

        if (event.target.value ==="Fahrenheit") {
            setUnit("C")
        } else {
            setUnit("F")
        }
    }
    function handleConvertChange() {
        console.log(degree,unit,convertunit)
        if(convertunit==="Fahrenheit"){
            setOutput(degree*9/5+32);
            setOutputUnit("°F")
        }
        else if(convertunit==="Celsius"){
            setOutput(degree*5/9+32);
            setOutputUnit("°C")
        }
    }
    return (
        <div className="outerBody">
            <div className="innerSectionBox">
                <div className="conversionBox">
                    <div className="headerOfTemperatureCoverter">Enter Temperature</div>
                    <div className="label"><label>Degree</label></div>
                    <input type="number" value={degree} onChange={handleDegreeChange} />
                    <select value={unit} onChange={handleUnitChange}>
                        <option value="C">C°</option>
                        <option value="F">F°</option>
                    </select>
                    <div>
                        <div className="label"><label>Convert In</label></div>
                        <select
                            className="unitConverter"
                            value={convertunit}
                            onChange={handleConvertInUnitChange}
                        >
                            <option value={"Celsius"}>Celsius  </option>
                            <option value={"Fahrenheit"}>Fahrenheit</option>
                        </select>
                    </div>
                    <div className="buttonsSection">
                        <button className="convertButton" onClick={handleConvertChange}>
                            Convert
                        </button>   
                    </div>
                </div>
                    <div className="outputBox" value={outputUnit}>
                        {output}<sup>{outputUnit}</sup>
                    </div>
            </div>
        </div>
    );
}
