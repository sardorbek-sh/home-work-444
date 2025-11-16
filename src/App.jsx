import { useEffect, useState } from 'react';
import './App.css'

function App() {
  const [school, setSchool] = useState(0);


  const plus = () => {
    setSchool(prev => {
      if (prev + 5 > 50) return prev;
      return prev + 5;
    });
  }


  const minusCancel = (status) => {
    if (status === 'minus') {
      setSchool(prev => {
        if (prev - 5 < 0) return 0;
        return prev - 5;
      });
    } else {
      setSchool(1);
    }
  }


  const [_, setData] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setData(data))
      .catch((error) => { console.log(error); })
  }, [])



  useEffect(() => {
    console.log('hello', school);
  }, [school])
  return (
    <div>
      <h1>
        state:
        {school}
      </h1>
      { }
      <button onClick={plus}>Click</button>

      <button onClick={() => {
        minusCancel('minus')
      }}>Minus</button>

    </div>
  )
}

export default App
