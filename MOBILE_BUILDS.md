# Syntax Circle Mobile Builds

Syntax Circle now has Capacitor mobile wrappers for Android and iOS.

## Android

Build the installable debug APK on this Windows machine:

```powershell
npm run android:apk
```

The APK is copied to:

```text
dist/mobile/SyntaxCircle-android-debug.apk
```

The package name is:

```text
com.quantumcupcake.syntaxcircle
```

## iOS

The iOS Xcode project is in:

```text
ios/App/App.xcodeproj
```

An `.ipa` needs macOS, Xcode, CocoaPods and Apple signing credentials. Open the project on a Mac, choose the signing team, then archive and export the app from Xcode.
