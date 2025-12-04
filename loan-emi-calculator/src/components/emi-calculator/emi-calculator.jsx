import { useState } from "react";

export function EMICalculator(){

    const [amount, setAmount] = useState(100000);
    const [year, setYear] = useState(1);
    const [rate, setRate] = useState(10.45);
    const [emi, setEmi] = useState(0);
    const [toggle, setToggle] = useState('hidden');

    function handleAmountChange(e){
        setAmount(e.target.value);
    }

    function handleYearChange(e){
        setYear(e.target.value);
    }


    function handleRateChange(e){
        setRate(e.target.value);
    }

    function handleCalculateClick(){
        let P = amount;
        let N = year*12;
        let R = rate/12/100;
        let EMI = P*R*(Math.pow(1+R,N)) / (Math.pow(1+R,N)-1);
        setEmi(EMI);
        setToggle('visible');
    }


    return(
        <div className="container-fluid p-4 bg-secondary">
           <div className="bg-light p-4 m-3">
            <div className="fs-4 my-3 fw-bold text-center">Personal load EMI calculator</div>
            <div className="row my-4">
                <div className="col">
                    Amount you need <input type="text" value={amount} onChange={handleAmountChange} size="16" />
                </div>
                <div className="col">
                    for <input type="text" size="2" value={year} onChange={handleYearChange} /> years
                </div>
                <div className="col">
                    intrest rate <input type="text" size="4" value={rate} onChange={handleRateChange} /> %
                </div>
            </div>
            <div className="row my-4">
                <div className="col">
                    <input type="range" onChange={handleAmountChange} value={amount} min={100000} className="form-range" max={1000000} step={5000} />
                    <div>
                        <span className="float-start">&#8377; 1,00,000 </span>
                        <span className="float-end">&#8377; 10,00,000 </span>

                    </div>
                </div>
                <div className="col">
                    <input type="range" onChange={handleYearChange} value={year} min={1} max={5} className="form-range" />
                    <div>
                        <span className="float-start">1 </span>
                        <span className="float-end">5</span>

                    </div>

                </div>
                <div className="col">
                    <input type="range" onChange={handleRateChange} value={rate} min={10.45} max={18.45} step={0.01} className="form-range" />
                    <div>
                        <span className="float-start">10.45 </span>
                        <span className="float-end">18.45</span>

                    </div>

                </div>

            <div className=" row mt-4">
                <div className="col text-end"><button onClick={handleCalculateClick} className="btn btn-primary">Calculate</button>
                </div>
            </div>
            <div className="my-5">
                <div className="col text-center" style={{visibility:toggle}}>
                   Your montly installment amount is : <span className="fw-bold">{emi.toLocaleString('en', {style:"currency",currency:"INR", minimumFractionDigits:0})}</span> for next {year*12} months;
                </div>
            </div>
            </div>
            </div>
        </div>
    )
}

export default EMICalculator;