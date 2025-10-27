export const SeriesCard = ({elem}) => {
    const {id, img_url, name, rating, description, genre, watch_url } = elem;

    const ratingClass = rating >= 8 ? "super_hit" : "average";
    return(
    <li>
        <div>
        <img src={img_url} alt="" />
        </div>
        <h2>Name: {name} </h2>
        <h3>Rating: <span className={ `rating ${ratingClass}`}>{rating}</span></h3>
        <p className="text-3xl font-bold underline">
        Summary: {description}
        </p>
        <p>
        Genre: {genre}
        </p>
        <a href={watch_url} target="_blank">
            <button className={ ratingClass}>Watch Now</button>
        </a>
    </li>
    )
}