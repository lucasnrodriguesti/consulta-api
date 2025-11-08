//import axios from 'axios';

export default async function Api() {

    const res = await fetch("http://dragonball-api.com/api/characters")
    const data = await res.json();
    return data.items.map((val) => ({
        name: val.name,
        ki: val.ki,
        race: val.race,
        image: val.image,        // se quiser exibir a foto depois
        description: val.description // se existir
    }));
}