import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Menu, Spin } from 'antd';
import CryptoCurrencyCard from './components/CryptoCurrencyCard';

const App = () => {
  const [currencies, setCurrencies] = useState([]);
  const [currencyId, setCurrencyId] = useState(1);
  const [currencyData, setCurrency] = useState(null);

  const fetchCurrencies = () => {
    axios.get('http://127.0.0.1:8000/currrencies/').then(r => {
      const currenciesResponse = r.data;
      const currenciesItems = currenciesResponse.map(row => {
        return {key: row.id, label: row.name };
      })
      const menuItems = [
        {
          key: 'g1',
          label: 'Криптовалюты',
          type: 'group',
          children: currenciesItems,
        },
      ];
      setCurrencies(menuItems);
    });
  };

  const fetchCurrency = (currencyId) => {
    axios.get(`http://127.0.0.1:8000/currrencies/${currencyId}`).then(r => {
      setCurrency(r.data);
      console.log(currencyData);
    });
  }

  const onClick = (e) => {
    const currencyId = e.key;
    console.log(currencyId);
    setCurrencyId(currencyId);
  };

  useEffect(() => {
    fetchCurrency(currencyId);
  }, [currencyId]);

  useEffect(() => {
    fetchCurrencies();
  }, []);

  return (
    <div className='flex items-center'>
      <Menu
        onClick={onClick}
        style={{ width: 256 }}
        // defaultSelectedKeys={['1']}
        // defaultOpenKeys={['sub1']}
        mode="inline"
        items={currencies}
        className='h-screen overflow-scroll'
      />

      <div className='mx-auto my-auto'>
        {currencyData ? <CryptoCurrencyCard currency={currencyData}/> : <Spin size='large'/>}
      </div>
    </div>
    
  );
};
export default App;