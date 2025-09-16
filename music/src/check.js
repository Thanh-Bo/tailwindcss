import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const musicList = [
  { img: "images/stay.png", name: "Stay", artist: "The Kid LAROI, Justin Bieber", music: "music/stay.mp3" },
  { img: "images/fallingdown.jpg", name: "Falling Down", artist: "Wid Cards", music: "music/fallingdown.mp3" },
  { img: "images/faded.png", name: "Faded", artist: "Alan Walker", music: "music/Faded.mp3" },
  { img: "images/ratherbe.jpg", name: "Rather Be", artist: "Clean Bandit", music: "music/Rather Be.mp3" },
];

const formatTime = (time) => {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
};

const App = () => {
  const [trackIndex, setTrackIndex] = useState(0);  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRandom, setIsRandom] = useState(false);
  const [currentTime, setCurrentTime] = useState("00:00");
  const [totalDuration, setTotalDuration] = useState("00:00");
  const audioRef = useRef(new Audio(musicList[trackIndex].music));

  const loadTrack = (index) => {
    const track = musicList[index];
    audioRef.current.src = track.music;
    audioRef.current.load();
    setTrackIndex(index);
    resetProgress();
  };

  const resetProgress = () => {
    setCurrentTime("00:00");
    setTotalDuration("00:00");
  };

  const playPauseTrack = () => {
    isPlaying ? audioRef.current.pause() : audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const changeTrack = (direction) => {
    let index = trackIndex;
    if (direction === "next") {
      index = isRandom ? Math.floor(Math.random() * musicList.length) : (index + 1) % musicList.length;
    } else {
      index = index === 0 ? musicList.length - 1 : index - 1;
    }
    loadTrack(index);
    if (isPlaying) audioRef.current.play();
  };

  const updateProgress = () => {
    setCurrentTime(formatTime(audioRef.current.currentTime));
    setTotalDuration(formatTime(audioRef.current.duration || 0));
  };

  useEffect(() => {
    audioRef.current.addEventListener("timeupdate", updateProgress);
    audioRef.current.addEventListener("ended", () => changeTrack("next"));
    return () => {
      audioRef.current.removeEventListener("timeupdate", updateProgress);
      audioRef.current.removeEventListener("ended", () => changeTrack("next"));
    };
  }, [trackIndex]);

  useEffect(() => {
    loadTrack(trackIndex);
  }, []);


  

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-purple-700 to-blue-500">
      <div className="bg-gray-200 p-6 rounded-lg shadow-lg text-center w-96">
        {/* Track Details */}
        <div className="flex flex-col items-center">
          <img src={musicList[trackIndex].img} alt="track-art" className="w-40 h-40 rounded-full shadow-lg mb-4" />
          <h4 className="text-lg font-bold">{musicList[trackIndex].name}</h4>
          <p className="text-sm text-gray-600">{musicList[trackIndex].artist}</p>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between items-center my-4">
          <span className="text-sm">{currentTime}</span>
          <input
            type="range"
            className="w-3/5"
            min="0"
            max="100"
            value={(audioRef.current.currentTime / audioRef.current.duration) * 100 || 0}
            onChange={(e) => {
              audioRef.current.currentTime = (audioRef.current.duration * e.target.value) / 100;
            }}
          />
          <span className="text-sm">{totalDuration}</span>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-10 my-4">
          <button onClick={() => setIsRandom(!isRandom)}>
            <i className={`fas fa-random text-2xl ${isRandom ? "text-black" : "text-gray-400"}`} />
          </button>
          <button onClick={() => changeTrack("prev")}>
            <i className="fas fa-step-backward text-2xl text-gray-400" />
          </button>
          <button onClick={playPauseTrack}>
            <i className={`fas fa-${isPlaying ? "pause" : "play"} text-4xl text-blue-600`} />
          </button>
          <button onClick={() => changeTrack("next")}>
            <i className="fas fa-step-forward text-2xl text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
