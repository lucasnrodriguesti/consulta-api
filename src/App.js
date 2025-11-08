import './App.css';
import Api from './services/Api';
import { useState, useEffect } from 'react';


export default function App() {

  // const [name, setName] = useState([]);
  // const [ki, setKi] = useState([]);
  // const [race, setRace] = useState([]);
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    Api()
      .then((data) => {
        setCharacters(data);
        console.log(data) // salva o array inteiro no state
      })
      .catch((err) => console.error("Erro ao buscar API:", err));
  }, []);

  return (
    <div className='App'>
      {characters.map((char, index) => (
        <div key={index} className='styleCharacters'>
          <img src={char.image} alt="" />
          <p>Name: {char.name}</p>
          <p>Ki: {char.ki}</p>
          <p>Race: {char.race}</p>
          <p>Description: {char.description}</p>
        </div>
      ))}
    </div>
  )
}