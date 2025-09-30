import { useState } from "react"

function CurrencyConverter (){
    const [amount, setAmount] =useState(1)
    const [fromCurrency, setFromCurrency] = useState('USD')
    const [toCurrency, setToCurrency] = useState('EUR')
    const exchangeRate = {
        USD: { EUR: 0.91, INR: 83.12 },
        EUR: { USD: 1.10, INR: 91.35 },
        INR: { USD: 0.012, EUR: 0.011 },
    }

    const convert = () => {
        if(fromCurrency === toCurrency) return amount
        const rate= exchangeRate[fromCurrency][toCurrency]
        return (amount*rate).toFixed(2)
    }

    return (
        <>
            <h2>Currency Converter</h2>
            <input type="number" value={amount} onChange={e=> setAmount(e.target.value)}/>
            <select value={fromCurrency} onChange={e=> setFromCurrency(e.target.value)}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="INR">INR</option>
            </select>
            <select value={toCurrency} onChange={e=> setToCurrency(e.target.value)}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="INR">INR</option>
            </select>
            <h2>Converted Currency: {convert()}</h2>
        </>
    )
}
export default CurrencyConverter