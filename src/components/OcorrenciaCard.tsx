import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ocorrencia } from '../types/ocorrencia';

interface OcorrenciaCardProps {
  ocorrencia: Ocorrencia;
  onPress: () => void;
}

const corGravidade = { Baixa: '#16a34a', Média: '#ca8a04', Alta: '#dc2626' };

// Item da lista de ocorrências.
export default function OcorrenciaCard({ ocorrencia, onPress }: OcorrenciaCardProps) {
  return (
    <TouchableOpacity style={estilos.card} onPress={onPress}>
      <Text style={estilos.titulo}>{ocorrencia.titulo}</Text>
      <Text style={estilos.info}>Local: {ocorrencia.local}</Text>
      <View style={estilos.linha}>
        <Text style={{ color: corGravidade[ocorrencia.gravidade], fontWeight: 'bold' }}>
          Gravidade {ocorrencia.gravidade}
        </Text>
        <Text style={ocorrencia.status === 'Aberta' ? estilos.aberta : estilos.resolvida}>
          {ocorrencia.status}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  titulo: { fontSize: 17, fontWeight: 'bold' },
  info: { color: '#555', marginTop: 4 },
  linha: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  aberta: { color: '#dc2626', fontWeight: 'bold' },
  resolvida: { color: '#16a34a', fontWeight: 'bold' },
});
