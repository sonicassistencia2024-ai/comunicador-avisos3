# Comunicador de Avisos

Projeto pronto para:
- **Windows (.exe portátil)** via Electron + electron-builder
- **Android (.apk)** via Capacitor + GitHub Actions (sem precisar instalar JDK/SDK no PC)

## Gerar .exe no Windows
```cmd
npm install
npm run build-exe
```
O executável sai em `dist/`.

## Gerar .apk via GitHub Actions
1. Suba esta pasta para um repositório no GitHub.
2. Vá em **Actions** > **Build Android APK** > **Run workflow**.
3. Baixe o artefato `comunicador-avisos-apk` (`app-debug.apk`).
