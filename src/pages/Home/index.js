import { useEffect, useState } from "react"
import api from "../../services/api"
import { useNavigate } from "react-router-dom"
import './styles.css'
import Loading from "../../components/Loading"

function Home() {

    const [nowPlaying, setNowPlaying] = useState([])
    const [popular, setPopular] = useState([])
    const [topRated, setTopRated] = useState([])
    const [upcoming, setUpcoming] = useState([])
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)

    async function loadNowPlayingMovies() {
        const response = await api.get("movie/now_playing", {
            params: {
                api_key: 'df768e428d4c982cf608d095543aec1f',
                language: 'pt-BR',
                page: 1,
            }
        })

        return response.data.results.slice(0, 10)
    }

    async function loadTopRatedMovies() {
        const response = await api.get("movie/top_rated", {
            params: {
                api_key: 'df768e428d4c982cf608d095543aec1f',
                language: 'pt-BR',
                page: 1,
            }
        })

        return response.data.results.slice(0, 10)
    }

    async function loadPopularMovies() {
        const response = await api.get("movie/popular", {
            params: {
                api_key: 'df768e428d4c982cf608d095543aec1f',
                language: 'pt-BR',
                page: 1,
            }
        })

        return response.data.results.slice(0, 10)
    }

    async function loadUpcomingMovies() {
        const response = await api.get("movie/upcoming", {
            params: {
                api_key: 'df768e428d4c982cf608d095543aec1f',
                language: 'pt-BR',
                page: 1,
            }
        })

        return response.data.results.slice(0, 10)
    }

    useEffect(() => {

        async function loadAllMovies() {

            const [
                topRated,
                popular,
                nowPlaying,
                upcoming
            ] = await Promise.all([
                loadTopRatedMovies(),
                loadPopularMovies(),
                loadNowPlayingMovies(),
                loadUpcomingMovies()
            ])

            setTopRated(topRated)
            setPopular(popular)
            setNowPlaying(nowPlaying)
            setUpcoming(upcoming)

            setLoading(false)
        }

        loadAllMovies()

    }, [])

    if (loading) {
        return (
            <Loading />
        )
    }

    return (
        <div className="container">
            <div className="topic-movies">

                <section>

                    <h1 className="title-top-movies">Now Playing</h1>

                    <ul className="movies">
                        {nowPlaying.map((movie) => {
                            return (
                                <li key={movie.id} onClick={ () => navigate(`/filme/${movie.id}`) }>

                                    <img src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`} alt={movie.title} className="img-movie" />

                                    <div className="rating">☆ {movie.vote_average.toFixed(1).replace('.', ',')} • {movie.vote_count} reviews</div>

                                    <h2 className="title-movie">{movie.title}</h2>

                                </li>
                            )
                        })}
                    </ul>

                </section>

                <section>

                    <h1 className="title-top-movies">Popular</h1>

                    <ul className="movies">
                        {popular.map((movie) => {
                            return (
                                <li key={movie.id} onClick={ () => navigate(`/filme/${movie.id}`) }>

                                    <img src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`} alt={movie.title} className="img-movie" />

                                    <div className="rating">☆ {movie.vote_average.toFixed(1).replace('.', ',')} • {movie.vote_count} reviews</div>

                                    <h2 className="title-movie">{movie.title}</h2>

                                </li>
                            )
                        })}
                    </ul>

                </section>

                <section >

                    <h1 className="title-top-movies">Top Rated</h1>

                    <ul className="movies">
                        {topRated.map((movie) => {
                            return (
                                <li key={movie.id} onClick={ () => navigate(`/filme/${movie.id}`) }>

                                    <img src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`} alt={movie.title} className="img-movie" />

                                    <div className="rating">☆ {movie.vote_average.toFixed(1).replace('.', ',')} • {movie.vote_count} reviews</div>

                                    <h2 className="title-movie">{movie.title}</h2>

                                </li>
                            )
                        })}
                    </ul>

                </section>

                <section >

                    <h1 className="title-top-movies">Coming soon</h1>

                    <ul className="movies">
                        {upcoming.map((movie) => {
                            return (
                                <li key={movie.id} onClick={ () => navigate(`/filme/${movie.id}`) }>

                                    <img src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`} alt={movie.title} className="img-movie" />

                                    <div className="rating">☆ {movie.vote_average.toFixed(1).replace('.', ',')} • {movie.vote_count} reviews</div>

                                    <h2 className="title-movie">{movie.title}</h2>

                                </li>
                            )
                        })}
                    </ul>

                </section>

            </div>
        </div>
    )
}

export default Home