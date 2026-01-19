interface ConverterProps {
    baseCurrency: string,
    amount: number,
    rate: number,
    currency?: string
}
const onConvert = (amount: number, rate: number): number => amount * rate

const Converter = ({baseCurrency, amount, rate, currency}: ConverterProps) => {
    return (
        <div>
            <h1>{currency}</h1>
            <h1>{rate}</h1>
            <h1>{amount}</h1>
            <p>{onConvert(amount, rate)}</p>
        </div>
    )
}
export default Converter;