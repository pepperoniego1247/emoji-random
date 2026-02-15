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
    6: "/assets/boom.mp3",
    7: "/assets/phone.mp3"
  };

  const handleOnHover = () => {
    const randomIndex = Math.floor(Math.random() * emojis.length);
    setIndex(randomIndex);
  };

  // --- LOGICA DE MOVIMIENTO (COMPARTIDA) ---
  const moveButtonRandomly = () => {
    const randomTop = Math.floor(Math.random() * 70) + 10; 
    const randomLeft = Math.floor(Math.random() * 70) + 10;
    
    setBtnPosition({
      position: "absolute",
      top: `${randomTop}%`,
      left: `${randomLeft}%`,
      transition: "all 0.3s ease-in-out"
    });
    setEscapeCount(prev => prev + 1);
  };

  // --- HANDLERS PARA PC ---
  const handlePCHover = () => {
    if (escapeCount < 2) {
      moveButtonRandomly();
    }
  };

  const getPCText = () => {
    if (escapeCount === 0) return "Dale click acá";
    if (escapeCount === 1) return "¡Muy lento! 🐌";
    return "Bueno, ya. Dale 🙄";
  };

  // --- HANDLERS PARA MÓVIL ---
  const handleMobileClick = () => {
    if (escapeCount < 2) {
      moveButtonRandomly(); // Si es click 1 o 2, se mueve
    } else {
      handleStart(); // Al tercer click, inicia
    }
  };

  const getMobileText = () => {
    if (escapeCount === 0) return "Tócame... si puedes 👇";
    if (escapeCount === 1) return "¡Tienes dedos de mantequilla! 🧈";
    return "Ok, ganaste. Entra. 😒";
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
    <div className="flex justify-center items-center h-screen w-screen relative bg-gray-50 overflow-hidden"> 
      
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
        <div className="flex flex-col items-center gap-12 p-4">
          
          <div className="text-center space-y-5 pb-10 animate-bounce select-none">
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#333' }}>
              A ver si muy gay... 😏
            </Typography>
            <Typography variant="body1" sx={{ color: '#666' }}>
              Pasa el mouse o <b>toca el emoji</b> rápido hasta encontrar los <b>4 GIFs secretos 🤫</b> GAAAAAAA.
            </Typography>
            <Typography variant="caption" sx={{ color: '#999', fontStyle: 'italic' }}>
              (Vamos, finge que estás trabajando)
            </Typography>
          </div>

          <Typography
            component="div"
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "fit-content",
              fontSize: { xs: "150px", md: "200px" }, 
              cursor: "pointer",
              transition: "all 0.3s ease-in-out",
              rotate: "180deg",
              transform: "scale(1)",
              backgroundColor: "gray.200",
              userSelect: "none", 
              filter: `drop-shadow(2px 0px 0px white) drop-shadow(-2px 0px 0px white) drop-shadow(0px 2px 0px white) drop-shadow(0px -2px 0px white)`,
              "&:hover": {
                transform: "scale(1.5)",
                rotate: "0deg",
                filter: `drop-shadow(3px 0px 0px orange) drop-shadow(-3px 0px 0px orange) drop-shadow(0px 3px 0px orange) drop-shadow(0px -3px 0px orange)`,
              },
              "&:active": {
                 transform: "scale(1.3)", 
                 rotate: "0deg",
              }
            }}
            onMouseEnter={handleOnHover} 
            onClick={handleOnHover}      
          >
            {emojis[index].startsWith("/") ? (
              <img
                src={emojis[index]}
                alt="emoji"
                className="w-[200px] h-[200px] md:w-[300px] md:h-[300px]"
                style={{ objectFit: "contain", pointerEvents: "none" }}
              />
            ) : (
              emojis[index]
            )}
          </Typography>
        </div>
      ) : (
        <>
          {/* --- BOTÓN VERSIÓN PC (Se activa con Hover) --- */}
          {/* hidden en móvil, block en pantallas medianas/grandes */}
          <div className="hidden md:block">
            <Button 
              variant="contained" 
              onClick={handleStart} // Solo funciona si el botón deja de moverse (count >= 2)
              onMouseEnter={handlePCHover} 
              style={btnPosition} 
            >
              {getPCText()}
            </Button>
          </div>

          {/* --- BOTÓN VERSIÓN CELULAR (Se activa con Click/Tap) --- */}
          {/* block en móvil, hidden en pantallas medianas/grandes */}
          <div className="block md:hidden">
            <Button 
              variant="contained" 
              onClick={handleMobileClick} // Maneja el escape y el start
              style={btnPosition} 
            >
              {getMobileText()}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}