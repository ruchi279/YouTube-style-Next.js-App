import Link from "next/link";
import React from "react";
import MovieCard from "../components/MovieCard";
import styles from "@/app/styles/common.module.css"

const Movie = async() => {

    const url =process.env.RAPID_KEY;
const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': '3b0daa8772msha36f9b61f0910fep1cbed2jsn0a70b4e8f39e',
    'x-rapidapi-host': 'netflix54.p.rapidapi.com'
  }
};

    const res = await fetch(url,options);
    const data = await res.json();
    const main_data = data.titles;
    // console.log(main_data);

    return (
        <>
            <section className={styles.movieSection}>
                <div className={styles.container}>
                    <h1>Series & Movie</h1>
                    <div className={styles.card_section}>
                        {
                            main_data.map((curElem) => {
                                return <MovieCard key={curElem.jawSummary.id} {...curElem} />
                            })
                        }
                    </div>
                </div>
            </section>
        </>
    )
}

export default Movie;