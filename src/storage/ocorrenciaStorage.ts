// Persistência: as ocorrências ficam salvas no aparelho com AsyncStorage.
// Os dados continuam lá mesmo depois de fechar e abrir o app.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ocorrencia } from '../types/ocorrencia';

const CHAVE = '@ocorrencias';

export async function listarOcorrencias(): Promise<Ocorrencia[]> {
  const json = await AsyncStorage.getItem(CHAVE);
  return json ? JSON.parse(json) : [];
}

async function salvarLista(lista: Ocorrencia[]): Promise<void> {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(lista));
}

export async function buscarOcorrencia(id: string): Promise<Ocorrencia | undefined> {
  const lista = await listarOcorrencias();
  return lista.find((o) => o.id === id);
}

export async function adicionarOcorrencia(nova: Ocorrencia): Promise<void> {
  const lista = await listarOcorrencias();
  await salvarLista([nova, ...lista]);
}

export async function atualizarOcorrencia(alterada: Ocorrencia): Promise<void> {
  const lista = await listarOcorrencias();
  await salvarLista(lista.map((o) => (o.id === alterada.id ? alterada : o)));
}

export async function excluirOcorrencia(id: string): Promise<void> {
  const lista = await listarOcorrencias();
  await salvarLista(lista.filter((o) => o.id !== id));
}
