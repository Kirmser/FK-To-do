function Lenguaje({ nombre, likes, onLike }) {
    return (
        <li>
            {nombre} - {likes} likes
            <button onClick={onLike}>+1</button>
        </li>
    );
}

export default Lenguaje;