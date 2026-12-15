import { Alert, Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';

export type PickedFile = { uri: string; contentType: string };

/** Camera on native; library on web (Pages / desktop). */
export async function pickImage(fromCamera: boolean): Promise<PickedFile | null> {
  const useCamera = fromCamera && Platform.OS !== 'web';

  if (useCamera) {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permission needed', 'Allow camera to photograph the service tag.');
      return null;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    const asset = result.assets?.[0];
    if (result.canceled || !asset?.uri) return null;
    return { uri: asset.uri, contentType: asset.mimeType || 'image/jpeg' };
  }

  if (Platform.OS !== 'web') {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permission needed', 'Allow photo library to attach images.');
      return null;
    }
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    quality: 0.7,
  });
  const asset = result.assets?.[0];
  if (result.canceled || !asset?.uri) return null;
  return { uri: asset.uri, contentType: asset.mimeType || 'image/jpeg' };
}

/** A PDF receipt or service tag. */
export async function pickPdf(): Promise<PickedFile | null> {
  const result = await DocumentPicker.getDocumentAsync({
    type: 'application/pdf',
    copyToCacheDirectory: true,
    multiple: false,
  });
  const asset = result.assets?.[0];
  if (result.canceled || !asset?.uri) return null;
  const contentType = (asset.mimeType || 'application/pdf').split(';')[0]!.trim().toLowerCase();
  if (contentType && contentType !== 'application/pdf' && contentType !== 'application/octet-stream') {
    Alert.alert('PDF only', 'Choose a PDF file.');
    return null;
  }
  return { uri: asset.uri, contentType: 'application/pdf' };
}
