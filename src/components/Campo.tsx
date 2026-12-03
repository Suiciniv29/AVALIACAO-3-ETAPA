import { StyleSheet, Text, TextInput } from 'react-native';

interface CampoProps {
  rotulo: string;
  valor: string;
  onChange: (texto: string) => void;
  erro?: string;
  multilinha?: boolean;
}

// Campo de texto com rótulo e mensagem de erro.
export default function Campo({ rotulo, valor, onChange, erro, multilinha }: CampoProps) {
  return (
    <>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <TextInput
        style={[estilos.input, multilinha && estilos.multilinha, erro ? estilos.inputErro : null]}
        value={valor}
        onChangeText={onChange}
        multiline={multilinha}
      />
      {erro ? <Text style={estilos.erro}>{erro}</Text> : null}
    </>
  );
}

const estilos = StyleSheet.create({
  rotulo: { fontSize: 15, fontWeight: 'bold', marginTop: 12, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  multilinha: { height: 100, textAlignVertical: 'top' },
  inputErro: { borderColor: '#dc2626' },
  erro: { color: '#dc2626', marginTop: 4 },
});
