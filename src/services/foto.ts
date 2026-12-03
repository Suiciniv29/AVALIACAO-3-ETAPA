// Recurso nativo: câmera e galeria do celular (expo-image-picker).
// Devolve o endereço da foto, ou null se o usuário cancelar ou negar a permissão.

import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

export async function tirarFoto(): Promise<string | null> {
  const permissao = await ImagePicker.requestCameraPermissionsAsync();
  if (!permissao.granted) {
    Alert.alert('Permissão negada', 'Sem acesso à câmera não é possível tirar a foto.');
    return null;
  }
  try {
    const resultado = await ImagePicker.launchCameraAsync({ quality: 0.5 });
    return resultado.canceled ? null : resultado.assets[0].uri;
  } catch {
    // Ex.: emulador sem câmera
    Alert.alert('Câmera indisponível', 'Não foi possível abrir a câmera. Use a galeria.');
    return null;
  }
}

export async function escolherDaGaleria(): Promise<string | null> {
  const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permissao.granted) {
    Alert.alert('Permissão negada', 'Sem acesso à galeria não é possível escolher a foto.');
    return null;
  }
  const resultado = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    quality: 0.5,
  });
  return resultado.canceled ? null : resultado.assets[0].uri;
}
