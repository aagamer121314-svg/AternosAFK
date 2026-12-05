@echo off
title Aternos AFK Keeper
cd /d C:\Users\aagam\AternosAFK
:loop
node afk.js
ping -n 11 127.0.0.1 >nul
goto loop
