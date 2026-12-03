import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface BotaoProps {
  titulo: string;
  onPress: () => void;
  cor?: string;
}

// Botão padrão do app. A cor é opcional (azul por padrão).
export default function Botao({ titulo, onPress, cor = '#2563eb' }: BotaoProps) {
  return (
    <TouchableOpacity style={[estilos.botao, { backgroundColor: cor }]} onPress={onPress}>
      <Text style={estilos.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botao: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  texto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
