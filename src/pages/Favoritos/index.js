import { useEffect, useState } from 'react'
import './styles.css'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

function Favoritos() {

    const [movies, setMovies] = useState([])

    useEffect(() => {
        const myList = localStorage.getItem('@watchflix')

        setMovies(JSON.parse(myList) || [])

    }, [])

    const deleteMovie = (id) => {

        if (!movies.some(movie => movie.id === id)) return

        const deleteMovie = movies.filter(movie => movie.id !== id)

        setMovies(deleteMovie)
        localStorage.setItem('@watchflix', JSON.stringify(deleteMovie))
        toast.success('movie successfully deleted.')

    }

    return (
        <div className='my-movies'>
            <h1>Meus Filmes</h1>

            {movies.length === 0 && <span>Você não possui nenhum filme salvo :(</span>}

            <ul>
                {movies.map((movie) => {
                    return (
                        <li key={movie.id}>
                            <span>{movie.title}</span>
                            <div>
                                <Link to={`/filme/${movie.id}`}>Ver detalhes</Link>
                                <button onClick={() => deleteMovie(movie.id)}>Excluir</button>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default Favoritos