import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const musicList = [
  { img: "images/stay.png", name: "Stay", artist: "The Kid LAROI, Justin Bieber", music: "music/stay.mp3" },
  { img: "images/fallingdown.jpg", name: "Falling Down", artist: "Wid Cards", music: "music/fallingdown.mp3" },
  { img: "images/faded.png", name: "Faded", artist: "Alan Walker", music: "music/Faded.mp3" },
  { img: "images/ratherbe.jpg", name: "Rather Be", artist: "Clean Bandit", music: "music/Rather Be.mp3" },
];
const App = () => {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying , setIsPlaying] = useState(false);
  const [isRandom, setIsRAndom] = useState(false);
  const [currentTime, setCurrentTime] = useState("00:00");// if i remove this shit. What happened ? 
  const [totalDuration, setTotalDuration] = useState("00:00");
  const audioRef = useRef(new Audio(musicList[trackIndex].music));

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const loadTrack = (index) => {
    const track = musicList[index];
    audioRef.current.src = track.music;
    audioRef.current.load();
    setTrackIndex(index);
    resetProgress();
  };
  
  const resetProgress = () => {
    setCurrentTime('00:00');
    setTotalDuration('00:00');
  };
  const playPauseTrack = () => {
    isPlaying ? audioRef.current.pause() : audioRef.current.play();
    setIsPlaying(!isPlaying);
  };
  const changeTrack = (direction ) => {
    let index = trackIndex;
    if (direction === 'next'){
      index = isRandom ? Math.floor(Math.random() * musicList.length) : (index + 1 ) % musicList.length;
    }
    else {
      index = isRandom ? Math.floor(Math.random() * musicList.length) : (index - 1 + musicList.length) % musicList.length;
    }
    loadTrack(index);
    if (isPlaying) audioRef.current.play();
    else audioRef.current.pause();
  }
  const  updateProgress = () => {
    setCurrentTime(formatTime(audioRef.current.currentTime));
    setTotalDuration(formatTime(audioRef.current.duration));
  };
  useEffect( () => {
    audioRef.current.addEventListener('timeupdate', updateProgress);
    audioRef.current.addEventListener('ended', () => changeTrack('next'));
    return () => {
      audioRef.current.removeEventListener('timeupdate', updateProgress);
      audioRef.current.removeEventListener('ended', () => changeTrack('next'));
    };
  }, [trackIndex]);
  useEffect(() => {
    loadTrack(trackIndex);
  }, []);
  
  return ( 
    <div className="flex items-center justify-center bg-gradient-to-r from-red-600 to-blue-500 h-screen ">
      <div className="bg-gray-200 p-5 rounderd-xl max-w-md rounded-xl text-center">
        <div className="flex flex-col items-center">
            <img src ={musicList[trackIndex].img} className="w-96 h-96  rounded-full mb-4 "/>
            <h3 className="text-lg font-bold ">{musicList[trackIndex].name}</h3>
            <p className="text-sm text-gray-600 ">{musicList[trackIndex].artist}</p>
        </div>
        <div className="flex justify-between items-center m-5">
          <span>{currentTime}</span>
          <input type="range" className="w-3/5" min = '0' max = '100'
            value={(audioRef.current.currentTime / audioRef.current.duration) * 100}
            onChange = {(e) => {
              audioRef.current.currentTime = (audioRef.current.duration * e.target.value) / 100;
            }}
          />
          <span>{totalDuration}</span>
        </div>
        <div className="flex justify-between gap-5 m-5">
          <button onClick={() => setIsRAndom(!isRandom)}>
            <i className= {`fas fa-random ${isRandom ? 'text-white' : 'text-black' }`}/>
          </button>
          <button onClick={() => changeTrack('prev')}>
            <i className="fas fa-step-backward text-black"/>
          </button>
          <button onClick={playPauseTrack}>
            <i className= {`fas fa-${isPlaying ? 'pause' : 'play'} text-black`}/>
          </button>
          <button onClick={() => changeTrack('next')}   >
            <i className="fas fa-step-forward text-black"></i>
          </button>
        </div>
      </div>
    </div>
  );
};
export default App;