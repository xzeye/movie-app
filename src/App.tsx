import { useState } from 'react'
import './App.css'
import { movies } from "./data/movies";

function App() {
  return (
    <div>
      <h1>Моя коллекция фильмов</h1>
      {movies.map(movie => (
        <div key={movie.id} style={{ marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
          <h2>{movie.title}</h2>
          <p><strong>Год:</strong> {movie.year}</p>
          <p><strong>Описание:</strong> {movie.description}</p>
        </div>
      ))}
    </div>
  );
}

export default App