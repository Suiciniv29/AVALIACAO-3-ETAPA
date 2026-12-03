// Tipos usados em todo o app.

export type Gravidade = 'Baixa' | 'Média' | 'Alta';

export type Status = 'Aberta' | 'Resolvida';

export interface Ocorrencia {
  id: string;
  titulo: string;
  local: string;
  descricao: string;
  gravidade: Gravidade;
  status: Status;
  data: string; // data de cadastro (ISO)
  foto: string | null; // endereço da foto no aparelho
}

// Telas da navegação e os parâmetros que cada uma recebe.
export type RootStackParamList = {
  Lista: undefined;
  Formulario: { id?: string }; // sem id = cadastro; com id = edição
  Detalhes: { id: string };
};
