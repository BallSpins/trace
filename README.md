# Panduan Build APK Dengan EAS Cloud dan Local

### A. Perisapan Sistem
1. **JDK**
2. **Android SDK**
   - Unduh "Command line tools only"
   - Letakkan di `D:/android/cmdline-tools/latest/bin`
3. **Environment Variable**:
   - `ANDROID_HOME`: `D:/android`
   - `Path`: Tambahkan `%ANDROID_HOME%\cmdline-tools\latest\bin` dan `%ANDROID_HOME%\platform-tools`

### B. Persiapan Proyek
```bash
  sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0"
```

### C. Cara Build
1. **Lewat EAS Cloud**:
    - ```bash
        eas build --platform android --profile preview
      ```
2. **Lewat EAS Local**:
    - ```bash
        eas build --platform android --profile local --local
      ```