import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Botao from '../components/Botao';
import Campo from '../components/Campo';
import { escolherDaGaleria, tirarFoto } from '../services/foto';
import {
  adicionarOcorrencia,
  atualizarOcorrencia,
  buscarOcorrencia,
} from '../storage/ocorrenciaStorage';
import { Gravidade, Ocorrencia, RootStackParamList } from '../types/ocorrencia';

type Props = NativeStackScreenProps<RootStackParamList, 'Formulario'>;

const GRAVIDADES: Gravidade[] = ['Baixa', 'Média', 'Alta'];

// Mesma tela para cadastrar (sem id) e editar (com id).
export default function FormularioScreen({ navigation, route }: Props) {
  const id = route.params.id;

  const [titulo, setTitulo] = useState('');
  const [local, setLocal] = useState('');
  const [descricao, setDescricao] = useState('');
  const [gravidade, setGravidade] = useState<Gravidade>('Baixa');
  const [foto, setFoto] = useState<string | null>(null);
  const [original, setOriginal] = useState<Ocorrencia | null>(null);
  const [erros, setErros] = useState<{ titulo?: string; local?: string; descricao?: string }>({});

  // Na edição, carrega os dados da ocorrência nos campos.
  useEffect(() => {
    navigation.setOptions({ title: id ? 'Editar ocorrência' : 'Nova ocorrência' });
    if (id) {
      buscarOcorrencia(id).then((o) => {
        if (!o) return;
        setOriginal(o);
        setTitulo(o.titulo);
        setLocal(o.local);
        setDescricao(o.descricao);
        setGravidade(o.gravidade);
        setFoto(o.foto);
      });
    }
  }, [id, navigation]);

  // Verifica os campos obrigatórios. Retorna true se estiver tudo certo.
  function validar(): boolean {
    const novosErros: typeof erros = {};
    if (titulo.trim() === '') novosErros.titulo = 'Informe o título.';
    if (local.trim() === '') novosErros.local = 'Informe o local.';
    if (descricao.trim().length < 5) novosErros.descricao = 'Descreva com pelo menos 5 letras.';
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  async function salvar() {
    if (!validar()) {
      Alert.alert('Atenção', 'Preencha os campos obrigatórios.');
      return;
    }
    try {
      if (original) {
        await atualizarOcorrencia({ ...original, titulo, local, descricao, gravidade, foto });
        Alert.alert('Sucesso', 'Ocorrência alterada.');
      } else {
        await adicionarOcorrencia({
          id: Date.now().toString(),
          titulo,
          local,
          descricao,
          gravidade,
          status: 'Aberta',
          data: new Date().toISOString(),
          foto,
        });
        Alert.alert('Sucesso', 'Ocorrência cadastrada.');
      }
      navigation.goBack();
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar a ocorrência.');
    }
  }

  return (
    <ScrollView style={estilos.tela} contentContainerStyle={{ paddingBottom: 40 }}>
      <Campo rotulo="Título *" valor={titulo} onChange={setTitulo} erro={erros.titulo} />
      <Campo rotulo="Local *" valor={local} onChange={setLocal} erro={erros.local} />
      <Campo
        rotulo="Descrição *"
        valor={descricao}
        onChange={setDescricao}
        erro={erros.descricao}
        multilinha
      />

      <Text style={estilos.rotulo}>Gravidade</Text>
      <View style={estilos.linha}>
        {GRAVIDADES.map((g) => (
          <TouchableOpacity
            key={g}
            style={[estilos.opcao, gravidade === g && estilos.opcaoMarcada]}
            onPress={() => setGravidade(g)}
          >
            <Text style={gravidade === g ? estilos.textoMarcado : undefined}>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={estilos.rotulo}>Foto (opcional)</Text>
      {foto ? <Image source={{ uri: foto }} style={estilos.foto} /> : null}
      <View style={estilos.linha}>
        <View style={{ flex: 1 }}>
          <Botao titulo="Câmera" cor="#4b5563" onPress={async () => setFoto((await tirarFoto()) ?? foto)} />
        </View>
        <View style={{ flex: 1 }}>
          <Botao
            titulo="Galeria"
            cor="#4b5563"
            onPress={async () => setFoto((await escolherDaGaleria()) ?? foto)}
          />
        </View>
      </View>

      <Botao titulo="Salvar" cor="#16a34a" onPress={salvar} />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, padding: 16, backgroundColor: '#f3f4f6' },
  rotulo: { fontSize: 15, fontWeight: 'bold', marginTop: 12, marginBottom: 4 },
  linha: { flexDirection: 'row', gap: 8 },
  opcao: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  opcaoMarcada: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  textoMarcado: { color: '#fff', fontWeight: 'bold' },
  foto: { width: '100%', height: 200, borderRadius: 8, marginBottom: 4 },
});
