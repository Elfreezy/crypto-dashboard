import { Card } from 'antd';

function CryptoCurrencyCard(props) {
  const { currency } = props;
  const round2 = (num) => {return Math.round(num * 100 ) / 100};
  const price = round2(currency.quote.USD.price);
  const percent_change_24h = round2(currency.quote.USD.percent_change_24h);
  const market_cap = round2(currency.quote.USD.market_cap);

  return (
    <Card 
    title={
      <div className='flex items-center gap-3'>
        <img className='h-10' src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${currency?.id || 1}.png`}/>
        <span>{currency?.name}</span>
      </div>
    }  
    style={{ width: 300 }}>
      <p>Текущая цена: {price},$</p>
      <p>Изменение цены за 24 часа: {percent_change_24h},%</p>
      <p>Текущая капитализация: {market_cap},$</p>
    </Card>
  )
}

export default CryptoCurrencyCard