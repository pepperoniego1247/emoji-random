"use client";

import { Button, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const emojis = ["😀", "🎉", "🚀", "/cat-laughing-4.jpg", "/sus-cat.gif", "/amongus.gif", "/whut.gif", "/cat.gif", "🌟", "💻", "📱", "🎨", "🎵", "🍕", "🍔", "🍟"];
  const [index, setIndex] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);

  // LOGICA PARA EL BOTON ESCAPISTA
  const [escapeCount, setEscapeCount] = useState<number>(0);
  const [btnPosition, setBtnPosition] = useState<React.CSSProperties>({}); 

  // Referencias de audio
  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const currentSfxRef = useRef<HTMLAudioElement | null>(null);

  // --- PRECARGA DE AUDIOS ---
  const audioCache = useRef<Record<number, HTMLAudioElement>>({});

  const sfxByIndex: Record<number, string> = {
    3: "/assets/Cat laughing meme.mp3",
    4: "/assets/Amongus impostor sound effect  tiktok version slow.mp3",
    5: "/assets/AMONGUS Meme sound effect.mp3",
    6: "/assets/Dramatic boom - Sound Effect.mp3",
    7: "/assets/phone.mp3"
  };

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

  // 1. Inicializar BGM y PRECARGAR SFX
  useEffect(() => {
    const audio = new Audio("/assets/backgroundmusic.mp3");
    audio.loop = true;
    audio.volume = 0.3;
    bgmRef.current = audio;

    Object.keys(sfxByIndex).forEach((key) => {
      const idx = Number(key);
      const sfx = new Audio(sfxByIndex[idx]);
      sfx.preload = "auto"; 
      audioCache.current[idx] = sfx;
    });

    return () => {
      audio.pause();
      bgmRef.current = null;
    };
  }, []); 

  // 2. Control de Audio al cambiar índice
  useEffect(() => {
    if (!isReady) return;

    if (currentSfxRef.current) {
      currentSfxRef.current.pause();
      currentSfxRef.current.currentTime = 0;
    }

    const cachedAudio = audioCache.current[index];

    if (cachedAudio) {
      bgmRef.current?.pause();
      
      cachedAudio.volume = 1.0;
      cachedAudio.currentTime = 0;
      currentSfxRef.current = cachedAudio;
      
      cachedAudio.play().catch(err => console.log("Error SFX:", err));

      cachedAudio.onended = () => {
         bgmRef.current?.play().catch(() => {});
      }
    } else {
      bgmRef.current?.play().catch(err => console.log("Error BGM resume:", err));
    }
    
  }, [index, isReady]);

  const handleStart = () => setIsReady(true);

  return (
    <div className="flex justify-center items-center h-screen w-screen relative bg-gray-50"> 
      
      {/* --- ZONA DE PRECARGA --- */}
      <div style={{ display: "none", width: 0, height: 0, overflow: "hidden" }}>
        {emojis.map((item, i) => {
          if (item.startsWith("/")) {
            return <img key={i} src={item} alt="preload" loading="eager" />;
          }
          return null;
        })}
      </div>

      {isReady ? (
        // CONTENEDOR FLEX-COL PARA PONER TEXTO ARRIBA Y EMOJI ABAJO
        <div className="flex flex-col items-center gap-12">
          
          {/* TEXTO SARCÁSTICO */}
          <div className="text-center space-y-5 pb-10 animate-bounce">
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#333' }}>
              A ver si muy gay... 😏
            </Typography>
            <Typography variant="body1" sx={{ color: '#666' }}>
              Entra y sal rápido con el mouse sobre el emoji hasta encontrar los <b>4 GIFs secretos 🤫</b> GAAAAAAA.
            </Typography>
            <Typography variant="caption" sx={{ color: '#999', fontStyle: 'italic' }}>
              (Vamos, finge que estás trabajando)
            </Typography>
          </div>

          {/* EMOJI INTERACTIVO */}
          <Typography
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
                filter: `drop-shadow(3px 0px 0px orange) drop-shadow(-3px 0px 0px orange) drop-shadow(0px 3px 0px orange) drop-shadow(0px -3px 0px orange)`,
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
        </div>
      ) : (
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