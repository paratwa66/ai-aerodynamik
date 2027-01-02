; Installationsprogramm für Windows. Aufruf aus dem Projektordner: makensis desktop/setup.nsi (vorher npm run windows)
Unicode true
!define NAME "AI Aerodynamik"
!define VER "0.12.0"
!define REG "Software\Microsoft\Windows\CurrentVersion\Uninstall\AIAerodynamik"
!include "MUI2.nsh"
!include "x64.nsh"
!include "FileFunc.nsh"
Name "${NAME} Beta"
OutFile "..\dist\AI Aerodynamik Setup ${VER}.exe"
InstallDir "$LOCALAPPDATA\Programs\AI Aerodynamik"
InstallDirRegKey HKCU "${REG}" "InstallLocation"
RequestExecutionLevel user
SetCompressor /SOLID lzma
VIProductVersion "0.12.0.0"
VIAddVersionKey /LANG=1031 "ProductName" "${NAME}"
VIAddVersionKey /LANG=1031 "FileDescription" "${NAME} Installation"
VIAddVersionKey /LANG=1031 "FileVersion" "${VER}"
VIAddVersionKey /LANG=1031 "LegalCopyright" "Copyright 2026 Thomas Koriath, GPL ab Version 2"
!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!define MUI_ABORTWARNING
!define MUI_PAGE_HEADER_TEXT "Bitte lesen"
!define MUI_PAGE_HEADER_SUBTEXT "Beta-Version, nur für Flugmodelle, ohne Garantie"
!define MUI_LICENSEPAGE_TEXT_TOP "Bitte lies diese Hinweise bis zum Ende."
!define MUI_LICENSEPAGE_TEXT_BOTTOM "Zum Fortfahren bitte bestätigen."
!define MUI_LICENSEPAGE_CHECKBOX
!define MUI_LICENSEPAGE_CHECKBOX_TEXT "Ich habe das gelesen und nutze das Programm auf eigenes Risiko"
!insertmacro MUI_PAGE_LICENSE "HINWEIS.txt"
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\AI Aerodynamik.exe"
!define MUI_FINISHPAGE_RUN_TEXT "AI Aerodynamik jetzt starten"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "German"
Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_OK|MB_ICONSTOP "AI Aerodynamik braucht ein 64-Bit-Windows ab Version 10."
    Abort
  ${EndIf}
FunctionEnd
Section "Programm"
  SetOutPath "$INSTDIR"
  File /r "..\dist\AI Aerodynamik-win32-x64\*"
  WriteUninstaller "$INSTDIR\Deinstallieren.exe"
  CreateShortCut "$SMPROGRAMS\AI Aerodynamik.lnk" "$INSTDIR\AI Aerodynamik.exe"
  CreateShortCut "$DESKTOP\AI Aerodynamik.lnk" "$INSTDIR\AI Aerodynamik.exe"
  WriteRegStr HKCU "${REG}" "DisplayName" "${NAME} Beta"
  WriteRegStr HKCU "${REG}" "DisplayVersion" "${VER}"
  WriteRegStr HKCU "${REG}" "Publisher" "Thomas Koriath"
  WriteRegStr HKCU "${REG}" "DisplayIcon" "$INSTDIR\AI Aerodynamik.exe"
  WriteRegStr HKCU "${REG}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${REG}" "UninstallString" '"$INSTDIR\Deinstallieren.exe"'
  WriteRegDWORD HKCU "${REG}" "NoModify" 1
  WriteRegDWORD HKCU "${REG}" "NoRepair" 1
  ${GetSize} "$INSTDIR" "/S=0K" $0 $1 $2
  IntFmt $0 "0x%08X" $0
  WriteRegDWORD HKCU "${REG}" "EstimatedSize" "$0"
SectionEnd
Section "Uninstall"
  Delete "$SMPROGRAMS\AI Aerodynamik.lnk"
  Delete "$DESKTOP\AI Aerodynamik.lnk"
  Delete "$INSTDIR\Deinstallieren.exe"
  Delete "$INSTDIR\*.dll"
  Delete "$INSTDIR\*.pak"
  Delete "$INSTDIR\*.bin"
  Delete "$INSTDIR\*.dat"
  Delete "$INSTDIR\*.json"
  Delete "$INSTDIR\*.txt"
  Delete "$INSTDIR\LICENSE"
  Delete "$INSTDIR\LICENSES.chromium.html"
  Delete "$INSTDIR\version"
  Delete "$INSTDIR\AI Aerodynamik.exe"
  RMDir /r "$INSTDIR\resources"
  RMDir /r "$INSTDIR\locales"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${REG}"
SectionEnd
