import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import Botao from '../components/Botao';
import OcorrenciaCard from '../components/OcorrenciaCard';
import { listarOcorrencias } from '../storage/ocorrenciaStorage';
import { Ocorrencia, RootStackParamList } from '../types/ocorrencia';

type Props = NativeStackScreenProps<RootStackParamList, 'Lista'>;

export default function ListaScreen({ navigation }: Props) {
  const [ocorrencias, setOcorrencias] = useState<Ocorrencia[]>([]);

  // Recarrega a lista sempre que a tela volta a aparecer
  // (depois de cadastrar, editar ou excluir).
  useFocusEffect(
    useCallback(() => {
      listarOcorrencias().then(setOcorrencias);
    }, []),
  );

  const abertas = ocorrencias.filter((o) => o.status === 'Aberta').length;

  return (
    <View style={estilos.tela}>
      <Text style={estilos.nomeApp}>Registro de Ocorrências</Text>
      <Text style={estilos.resumo}>
        {ocorrencias.length} registro(s) · {abertas} aberta(s)
      </Text>

      <FlatList
        data={ocorrencias}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <OcorrenciaCard
            ocorrencia={item}
            onPress={() => navigation.navigate('Detalhes', { id: item.id })}
          />
        )}
        ListEmptyComponent={
          <Text style={estilos.vazio}>Nenhuma ocorrência cadastrada ainda.</Text>
        }
      />

      <Botao titulo="+ Nova ocorrência" onPress={() => navigation.navigate('Formulario', {})} />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, padding: 16, backgroundColor: '#f3f4f6' },
  nomeApp: { fontSize: 24, fontWeight: 'bold' },
  resumo: { color: '#555', marginBottom: 12 },
  vazio: { textAlign: 'center', color: '#777', marginTop: 40 },
});
