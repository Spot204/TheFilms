import React, { useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Modal from "react-modal";
import YouTube from "react-youtube";

const responsive = {
  superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 5 },
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
};

const opts = {
  height: "390",
  width: "640",
  playerVars: { autoplay: 1 },
};

const MovieList = ({ title, data }) => {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [trailerKEY, setTrailerKEY] = useState("");

  const handleTrailer = async (id) => {
    setTrailerKEY("");
    try {
      const url = `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`;
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
        },
      };
      const movieKey = await fetch(url, options);
      const data = await movieKey.json();
      setTrailerKEY(data.results[0]?.key || "");
      setIsOpen(true);
    } catch (error) {
      setIsOpen(false);
      console.error("Error fetching movie trailer:", error);
    }
  };

  return (
    <div className="text-white p-10 mb-4">
      <h2 className="uppercase text-xl font-bold">{title}</h2>
      <Carousel className="flex items-center space-x-4" responsive={responsive}>
        {data.length > 0 &&
          data.map((item) => (
            <div
              key={item.id}
              className="w-[200px] h-[300px] relative group"
              onClick={() => handleTrailer(item.id)}
            >
              <div className="w-full h-full group-hover:scale-105 transition-transform duration-500 ease-in-out">
                <img
                  src={`${import.meta.env.VITE_IMG_KEY}${item.poster_path}`}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>
                <div className="absolute bottom-4 left-4">
                  <p className="uppercase text-md">
                    {item.title || item.original_title}
                  </p>
                </div>
              </div>
            </div>
          ))}
      </Carousel>
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setIsOpen(false)}
        style={{
          overlay: { position: "fixed", zIndex: 9999 },
          content: {
            top: "50%",
            left: "50%",
            right: "auto",
            bottom: "auto",
            transform: "translate(-50%, -50%)",
            marginRight: "-50%",
          },
        }}
        contentLabel="Trailer Modal"
      >
        {trailerKEY && <YouTube videoId={trailerKEY} opts={opts} />}
      </Modal>
    </div>
  );
};

export default MovieList;
