import { useEffect } from 'react';
import { Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppShell } from './src/components/AppShell';
import { ActivityTracker } from './src/components/ActivityTracker';
import { AssetProvider } from './src/data/AssetContext';
import { AuthProvider } from './src/data/AuthContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import { installPwaDocument, listenForInstallPrompt, registerServiceWorker } from './src/pwa/register';

function useWebFieldInset() {
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const id = 'servizio-field-inset';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent =
      'input, textarea { padding-left: 20px !important; padding-right: 16px !important; box-sizing: border-box; }' +
      // Paint the page paper colour everywhere, including the strip Android browsers show below
      // the content when the URL/navigation bar changes the visible height.
      ' html, body, #root { background-color: #F3F1EC; min-height: 100%; }' +
      ' html { background-color: #F3F1EC; }';
    document.head.appendChild(style);
    document.documentElement.style.backgroundColor = '#F3F1EC';
    document.body.style.backgroundColor = '#F3F1EC';
  }, []);
}

function usePwa() {
  useEffect(() => {
    installPwaDocument();
    listenForInstallPrompt();
    registerServiceWorker();
  }, []);
}

export default function App() {
  useWebFieldInset();
  usePwa();
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AssetProvider>
          <ActivityTracker>
            <AppShell>
              <RootNavigator />
            </AppShell>
          </ActivityTracker>
          <StatusBar style="dark" />
        </AssetProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
