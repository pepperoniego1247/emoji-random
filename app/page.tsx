"use client";

import { Button, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const emojis = ["😀", "🎉", "🚀", "/cat-laughing-4.jpg", "/sus-cat.gif", "/amongus.gif", "/whut.gif", "/cat.gif", "🌟", "💻", "📱", "🎨", "🎵", "🍕", "🍔", "🍟"];
  const [index, setIndex] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);

  const [escapeCount, setEscapeCount] = useState<number>(0);
  const [btnPosition, setBtnPosition] = useState<React.CSSProperties>({});

  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const currentSfxRef = useRef<HTMLAudioElement | null>(null);

  const handleOnHover = () => {
    const randomIndex = Math.floor(Math.random() * emojis.length);
    setIndex(randomIndex);
  };

  const handleButtonHover = () => {
    if (escapeCount < 2) {
      const randomTop = Math.floor(Math.random() * 70) + 10; 
      const randomLeft = Math.floor(Math.random() * 70) + 10;

      setBtnPosition({
        position: "absolute",
        top: `${randomTop}%`,
        left: `${randomLeft}%`,
        transition: "all 0.2s ease-in-out"
      });

      setEscapeCount(prev => prev + 1);
    }
  };

  const getButtonText = () => {
    if (escapeCount === 0) return "Dale click acá";
    if (escapeCount === 1) return "¡Muy lento! 😜";
    return "Ya, ahora sí dale 🙄";
  };

  const sfxByIndex: Record<number, string> = {
    3: "/assets/Cat laughing meme.mp3",
    4: "/assets/Amongus impostor sound effect  tiktok version slow.mp3",
    5: "/assets/AMONGUS Meme sound effect.mp3",
    6: "/assets/Dramatic boom - Sound Effect.mp3",
    7: "/assets/phone.mp3"
  };

  useEffect(() => {
    const audio = new Audio("/assets/backgroundmusic.mp3");
    audio.loop = true;
    audio.volume = 0.3;
    bgmRef.current = audio;

    return () => {
      audio.pause();
      bgmRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!isReady) return;

    if (currentSfxRef.current) {
      currentSfxRef.current.pause();
      currentSfxRef.current.currentTime = 0;
      currentSfxRef.current = null;
    }

    const sfxUrl = sfxByIndex[index];

    if (sfxUrl) {
      bgmRef.current?.pause();

      const sfx = new Audio(sfxUrl);
      sfx.volume = 1.0;
      currentSfxRef.current = sfx; 
      sfx.play().catch(err => console.log("Error SFX:", err));
      sfx.onended = () => {
         bgmRef.current?.play().catch(() => {});
      }

    } else {
      bgmRef.current?.play().catch(err => console.log("Error BGM resume:", err));
    }
    
  }, [index, isReady]);

  const handleStart = () => setIsReady(true);

  return (
    <div className="flex justify-center items-center h-screen w-screen relative"> 
      
      {isReady ? <Typography
        component="div"
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "fit-content",
          fontSize: "200px",
          cursor: "pointer",
          transition: "all 0.3s ease-in-out",
          rotate: "180deg",
          transform: "scale(1)",
          backgroundColor: "gray.200",
          filter: `drop-shadow(2px 0px 0px white) drop-shadow(-2px 0px 0px white) drop-shadow(0px 2px 0px white) drop-shadow(0px -2px 0px white)`,
          "&:hover": {
            transform: "scale(1.5)",
            rotate: "0deg",
            filter: `drop-shadow(3px 0px 0px white) drop-shadow(-3px 0px 0px white) drop-shadow(0px 3px 0px white) drop-shadow(0px -3px 0px white)`,
          },
        }}
        onMouseEnter={handleOnHover}
      >
        {emojis[index].startsWith("/") ? (
          <img
            src={emojis[index]}
            alt="emoji"
            style={{ width: "300px", height: "300px", objectFit: "contain" }}
          />
        ) : (
          emojis[index]
        )}
      </Typography>
        : (
          <Button 
            variant="contained" 
            onClick={handleStart}
            onMouseEnter={handleButtonHover}
            style={btnPosition}
          >
            {getButtonText()}
          </Button>
        )}
    </div>
  );
}