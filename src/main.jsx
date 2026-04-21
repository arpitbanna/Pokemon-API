import { createRoot } from 'react-dom/client'
import './index.css'

fetch("https://pokeapi.co/api/v2/pokemon?limit=10")
  .then(res => res.json())
  .then(data => {
    return Promise.all(
      data.results.map(poke =>
        fetch(poke.url).then(res => res.json())
      )
    )
  })
  .then(pokemonData => {
    console.log(pokemonData)
    const jsx = (
      <div className="container">
        <h1 className="title" >Pokemon API</h1>

        <div className="grid">
        {pokemonData.map((data , idx) => (
          <div className="card" >
            <h2>{idx + 1}. {data.name}</h2>
            <p>
              Abilities:
              {data.abilities.map(a => (
                <span className="badge" > {a.ability.name}</span>
              ))}
            </p>
            <p className="links">
              Cries:
              <a href={data.cries.latest}> Latest</a> |
              <a href={data.cries.legacy}> Legacy</a>
            </p>
            <p>
              Weight: {data.weight} Kg | Height: {data.height}
            </p>
            <p>
              <span><strong>Generation</strong> : {data.past_stats[0].generation.name}</span></p>
            <p className="species">
            <strong>Species:</strong> {data.species.name} -
              <a href={data.species.url}> Link</a>
            </p>
          </div>
        )
      )
    }
    </div>
      </div>
    )
    createRoot(document.getElementById('root')).render(jsx)
  })


// import { createRoot } from 'react-dom/client'

// fetch("https://pokeapi.co/api/v2/pokemon?limit=10")
// .then(res => res.json())
// .then( data => {
//   return data.results.map((poke) => {
//     fetch(poke.url)
//     .then(res => res.json())
//     .then(data => {
//       return (
//       <div>
//       <h2>{data.name}</h2>
//       <p> Abilities : {
//         data.abilities.map((data , idx) => {
//           return <span key={idx}>{data.ability.name}, </span>
//         }
//       )}</p>
//       <p>
//         <span>Cries : </span>
//         <span>{<a href={data.cries.latest}>Link</a> }, </span>
//         <span>{<a href={data.cries.legacy}>Link</a> }</span>
//       </p>
//       <p><span>Weight : {data.weight} Kg , </span><span>Height : {data.height} Ft , </span></p>
//       <p><span>Generation : {data.past_stats[0].generation.name}</span></p>
//       <p>
//         <span>Species : {data.species.name}</span> -
//         <span> {<a href={data.species.url}>Link</a> }</span>
//         </p>
//     </div>
//     )
//   })
//   })
//   }
// )
// .then(data => {
//   console.log(data)
//   let jsx = (
//     <div>
//       <h1>Pokemon Api</h1>
//       <div>{data}</div>
//     </div>
//   )
//   createRoot(document.getElementById('root')).render(jsx)
// })

// import { createRoot } from "react-dom/client";

// fetch("https://pokeapi.co/api/v2/pokemon/1/")
// .then(res => res.json())
// .then( data => {
//   return (
//     <div>
//       <h2>{data.name}</h2>
//       <p> Abilities : {
//         data.abilities.map((data , idx) => {
//           return <span key={idx}>{data.ability.name}, </span>
//         }
//       )}</p>
//       <p>
//         <span>Cries : </span>
//         <span>{<a href={data.cries.latest}>Link</a> }, </span>
//         <span>{<a href={data.cries.legacy}>Link</a> }</span>
//       </p>
//       <p><span>Weight : {data.weight} Kg , </span><span>Height : {data.height} Ft , </span></p>
//       <p><span>Generation : {data.past_stats[0].generation.name}</span></p>
//       <p>
//         <span>Species : {data.species.name}</span> -
//         <span> {<a href={data.species.url}>Link</a> }</span>
//         </p>
//     </div>
//   )
// })
// .then( output => {
//   let jsx = (
//     <div>
//       <h1>Pokemon</h1>
//       <div>{output}</div>
//     </div>
//   ) 
//   createRoot(document.getElementById('root')).render(jsx)
// })

