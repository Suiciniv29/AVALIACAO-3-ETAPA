import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import DetalhesScreen from './src/screens/DetalhesScreen';
import FormularioScreen from './src/screens/FormularioScreen';
import ListaScreen from './src/screens/ListaScreen';
import { RootStackParamList } from './src/types/ocorrencia';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Navegação em pilha (Stack) com as três telas do app.
export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator initialRouteName="Lista">
        <Stack.Screen name="Lista" component={ListaScreen} options={{ title: 'Ocorrências' }} />
        <Stack.Screen name="Formulario" component={FormularioScreen} />
        <Stack.Screen name="Detalhes" component={DetalhesScreen} options={{ title: 'Detalhes' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
