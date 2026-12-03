import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text } from 'react-native';
import Botao from '../components/Botao';
import {
  atualizarOcorrencia,
  buscarOcorrencia,
  excluirOcorrencia,
} from '../storage/ocorrenciaStorage';
import { Ocorrencia, RootStackParamList } from '../types/ocorrencia';

type Props = NativeStackScreenProps<RootStackParamList, 'Detalhes'>;

export default function DetalhesScreen({ navigation, route }: Props) {
  const [ocorrencia, setOcorrencia] = useState<Ocorrencia | null>(null);

  // Recarrega ao voltar da tela de edição.
  useFocusEffect(
    useCallback(() => {
      buscarOcorrencia(route.params.id).then((o) => setOcorrencia(o ?? null));
    }, [route.params.id]),
  );

  if (!ocorrencia) {
    return <Text style={estilos.tela}>Carregando...</Text>;
  }

  // Alterna o status entre Aberta e Resolvida.
  async function alterarStatus() {
    if (!ocorrencia) return;
    const alterada: Ocorrencia = {
      ...ocorrencia,
      status: ocorrencia.status === 'Aberta' ? 'Resolvida' : 'Aberta',
    };
    await atualizarOcorrencia(alterada);
    setOcorrencia(alterada);
  }

  function confirmarExclusao() {
    Alert.alert('Excluir', 'Deseja excluir esta ocorrência?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await excluirOcorrencia(route.params.id);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <ScrollView style={estilos.tela} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={estilos.titulo}>{ocorrencia.titulo}</Text>
      <Text style={estilos.item}>Local: {ocorrencia.local}</Text>
      <Text style={estilos.item}>Gravidade: {ocorrencia.gravidade}</Text>
      <Text style={estilos.item}>Status: {ocorrencia.status}</Text>
      <Text style={estilos.item}>
        Cadastrada em: {new Date(ocorrencia.data).toLocaleString('pt-BR')}
      </Text>
      <Text style={estilos.descricao}>{ocorrencia.descricao}</Text>

      {ocorrencia.foto ? <Image source={{ uri: ocorrencia.foto }} style={estilos.foto} /> : null}

      <Botao
        titulo={ocorrencia.status === 'Aberta' ? 'Marcar como resolvida' : 'Reabrir ocorrência'}
        cor="#16a34a"
        onPress={alterarStatus}
      />
      <Botao
        titulo="Editar"
        onPress={() => navigation.navigate('Formulario', { id: ocorrencia.id })}
      />
      <Botao titulo="Excluir" cor="#dc2626" onPress={confirmarExclusao} />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, padding: 16, backgroundColor: '#f3f4f6' },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  item: { fontSize: 16, marginBottom: 4 },
  descricao: { fontSize: 16, marginTop: 10, marginBottom: 10, lineHeight: 22 },
  foto: { width: '100%', height: 220, borderRadius: 8 },
});
