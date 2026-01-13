import { useEffect, useState } from "react"
import api from "../../services/api"
import { useNavigate, useParams } from "react-router-dom"
import './styles.css'
import Loading from "../../components/Loading"
import { toast } from "react-toastify"

function Filme() {

    const [movie, setMovie] = useState([])
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const { id } = useParams()

    useEffect(() => {

        async function loadMovie() {
            await api.get(`movie/${id}`, {
                params: {
                    api_key: 'df768e428d4c982cf608d095543aec1f',
                    language: 'pt-BR',
                }
            })
                .then((response) => {
                    setMovie(response.data)
                    setLoading(false)
                })
                .catch(() => {
                    navigate('/', { replace: true })
                    return;
                })


        }

        loadMovie()

    }, [navigate, id])

    function saveMovie() {

        const myList = localStorage.getItem("@watchflix")

        let savedMovies = []

        try {
            savedMovies = JSON.parse(myList) || []
            if (!Array.isArray(savedMovies)) {
                savedMovies = []
            }
        } catch {
            savedMovies = []
        }

        const hasMovie = savedMovies.some(
            (savedMovie) => savedMovie.id === movie.id
        )

        if (hasMovie) {
            toast.warn("Movie already saved.")
            return
        }

        savedMovies.push(movie)
        localStorage.setItem("@watchflix", JSON.stringify(savedMovies))
        toast.success("Movie saved successfully.")

    }

    function calcularDuracao(minutos) {
        const horas = Math.floor(minutos / 60);
        const mins = minutos % 60;
        return `${horas}h ${mins}min`;
    }

    if (loading) {
        return (
            <Loading />
        )
    }

    return (
        <div className="container-filme">
            <nav className="nav-back-save">
                <button onClick={() => navigate('/')}>く</button>
                <button onClick={saveMovie}>⛉</button>
            </nav>
            <div className="info-movie">
                <img src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`} alt={movie.title} />
                <div className="movie-content">
                    <h1>{movie.title}</h1>
                    <p>⭐ {movie.vote_average.toFixed(1)} | {movie.vote_count} reviews</p>
                    <span>
                        {calcularDuracao(movie.runtime)} •{" "}
                        {movie.genres.map(g => g.name).join(" / ")}
                    </span>
                    <a href={`https://youtube.com/results?search_query=${movie.title} Trailer`} target="_blank" rel="noopener noreferrer">
                        ▶ Watch Trailer
                    </a>

                </div>
            </div>
            <div className="sinopse">
                <h1>Sinopse</h1>
                {console.log(movie)}
                <p>{movie.overview}</p>
            </div>
        </div>




    )
}

export default Filme