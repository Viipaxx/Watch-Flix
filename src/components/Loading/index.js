import './styles.css'

function Loading() {
    return (
        <div className="load-container">
            <div className="loader">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>
            <h2>Carregando...</h2>
        </div>
    )
}

export default Loading