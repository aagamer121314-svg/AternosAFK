' AternosAFK guard ko hidden (bina window) start karta hai — pc on hote hi bot chalu.
Set WshShell = CreateObject("WScript.Shell")
WshShell.CurrentDirectory = "C:\Users\aagam\AternosAFK"
WshShell.Run """C:\Program Files\nodejs\node.exe"" ""C:\Users\aagam\AternosAFK\guard.js""", 0, False
