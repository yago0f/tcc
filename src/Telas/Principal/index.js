import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';



export default function Principal() {
  const navigation = useNavigation();

  const [cpf_usuario, setCpf] = useState('');
  const [email_usuario, setEmail] = useState('');
  const [senha_usuario, setSenha] = useState('');
  const [nome_usuario, setNome] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [abaAtiva, setAbaAtiva] = useState('login');

  const trocarAba = (aba) => {
    setAbaAtiva(aba);
    setEmail('');
    setSenha('');
    setNome('');
    setConfirmarSenha('');
  };

  const handleLogin = () => {
    navigation.replace("Home", {
      screen: "Tela1"
    });
  };

  const handleCadastro = async () => {
    const cpf = (cpf_usuario || '').trim();
    const email = (email_usuario || '').trim();
    const nome = (nome_usuario || '').trim();
    const senha = (senha_usuario || '').trim();
    const confirmar = (confirmarSenha || '').trim();

    if (!cpf || !email || !nome || !senha || !confirmar) {
      Alert.alert('Erro ao Salvar', 'Preencha os campos obrigatórios.');
      return;
    }

    if (senha !== confirmar) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }

    const cpfDigits = cpf_usuario.replace(/\D/g, '');
    if (cpfDigits.length < 11) {
      Alert.alert('Erro', 'CPF inválido. Insira pelo menos 11 dígitos.');
      return;
    }

    if (senha_usuario.length < 6) {
      Alert.alert('Erro', 'Senha muito curta (mínimo 6 caracteres).');
      return;
    }

    try {
      const obj = {
        cpf_usuario: cpfDigits,
        email_usuario: email_usuario,
        nome_usuario: nome_usuario,
        senha_usuario: senha_usuario,
      };

      const res = await api.post('/salvar.php', obj);

      if (res?.data?.sucesso === false) {
        const msg = res.data.mensagem || 'Não foi possível salvar.';
        Alert.alert('Erro ao Salvar', msg);
        return;
      }

      Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');

      setCpf('');
      setEmail('');
      setNome('');
      setSenha('');
      setConfirmarSenha('');

      console.log('Dados do cadastro:', obj, 'Resposta:', res?.data);
    } catch (error) {
      console.log('Erro ao salvar:', error);
      Alert.alert('Ops', 'Alguma coisa deu errado, tente novamente.');
    }
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView style={styles.container}>
        <View style={styles.top}>
          <View style={styles.logoRow}>
            <Image
              source={require('../../../assets/logo.png')}
              style={styles.img_logo}
            />
            <Text style={styles.logoText}>RebirthProsthetics</Text>
          </View>

          <Text style={styles.title}>Comece Agora</Text>
          <Text style={styles.subtitle}>
            Crie sua conta ou faça log in e explore sobre o app
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.tabs}>
            <TouchableOpacity
              style={abaAtiva === 'login' ? styles.tabActive : styles.tab}
              onPress={() => trocarAba('login')}
            >
              <Text style={abaAtiva === 'login' ? styles.tabTextActive : styles.tabText}>
                Log In
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={abaAtiva === 'signup' ? styles.tabActive : styles.tab}
              onPress={() => trocarAba('signup')}
            >
              <Text style={abaAtiva === 'signup' ? styles.tabTextActive : styles.tabText}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

          {abaAtiva === 'login' && (
            <>
              <Text style={styles.label}>Email</Text>
              <TextInput
                placeholder="Digite seu email"
                value={email_usuario}
                onChangeText={setEmail}
                style={styles.input}
                nativeID="loginEmail"
                testID="loginEmail"
                accessibilityLabel="loginEmail"
                autoComplete="email"
                textContentType="emailAddress"
              />

              <Text style={styles.label}>Senha</Text>
              <TextInput
                placeholder="Digite a senha"
                value={senha_usuario}
                onChangeText={setSenha}
                secureTextEntry
                style={styles.input}
                nativeID="loginSenha"
                testID="loginSenha"
                accessibilityLabel="loginSenha"
                autoComplete="password"
                textContentType="password"
              />

              <TouchableOpacity 
                style={styles.buttonPrimary}
                onPress={handleLogin}
              >
                <Text style={styles.buttonPrimaryText}>Entrar</Text>
              </TouchableOpacity>
                
              <TouchableOpacity style={styles.buttonSocial}>
                <Image
                  source={require('../../../assets/google.png')}
                  style={styles.iconSocial}
                />
                <Text style={styles.buttonSocialText}>Continue com Google</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.buttonSocial}>
                <Image
                  source={require('../../../assets/facebook.png')}
                  style={styles.iconSocial}
                />
                <Text style={styles.buttonSocialText}>Continue com Facebook</Text>
              </TouchableOpacity>
            </>
          )}

          {abaAtiva === 'signup' && (
            <>
              <Text style={styles.label}>CPF</Text>
              <TextInput
                placeholder="Digite seu CPF"
                value={cpf_usuario}
                onChangeText={setCpf}
                keyboardType="numeric"
                style={styles.input}
                nativeID="signupCpf"
                testID="signupCpf"
                accessibilityLabel="signupCpf"
                autoComplete="off"
              />

              <Text style={styles.label}>Email</Text>
              <TextInput
                placeholder="Digite seu email"
                value={email_usuario}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
                nativeID="signupEmail"
                testID="signupEmail"
                accessibilityLabel="signupEmail"
                autoComplete="email"
                textContentType="emailAddress"
              />

              <Text style={styles.label}>Nome</Text>
              <TextInput
                placeholder="Digite seu nome"
                value={nome_usuario}
                onChangeText={setNome}
                style={styles.input}
                nativeID="signupNome"
                testID="signupNome"
                accessibilityLabel="signupNome"
                autoComplete="name"
                textContentType="name"
              />

              <Text style={styles.label}>Senha</Text>
              <TextInput
                placeholder="Digite a senha"
                value={senha_usuario}
                onChangeText={setSenha}
                secureTextEntry
                style={styles.input}
                nativeID="signupSenha"
                testID="signupSenha"
                accessibilityLabel="signupSenha"
                autoComplete="password"
                textContentType="password"
              />

              <Text style={styles.label}>Confirmar Senha</Text>
              <TextInput
                placeholder="Confirme sua senha"
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
                secureTextEntry
                style={styles.input}
                nativeID="signupConfirmarSenha"
                testID="signupConfirmarSenha"
                accessibilityLabel="signupConfirmarSenha"
                autoComplete="password"
                textContentType="password"
              />

              <TouchableOpacity 
                style={styles.buttonPrimary}
                onPress={handleCadastro}
              >
                <Text style={styles.buttonPrimaryText}>Cadastrar</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },
  container: { flex: 1, backgroundColor: '#0b0f2a' },
  top: { paddingTop: 100, paddingHorizontal: 25 },
  logoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  img_logo: { width: 35, height: 35, marginRight: 10 },
  logoText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  title: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  subtitle: { color: '#ccc', marginTop: 10 },

  card: {
    backgroundColor: '#f5f5f5',
    marginTop: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    marginBottom: 20,
  },

  tabActive: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
  },

  tab: { flex: 1, padding: 10 },

  tabText: { textAlign: 'center', color: '#777' },

  tabTextActive: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#000',
  },

  label: { marginTop: 10, marginBottom: 5, color: '#555' },

  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 45,
    marginBottom: 10,
  },

  buttonPrimary: {
    backgroundColor: '#5a5af0',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
  },

  buttonPrimaryText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  buttonSocial: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginTop: 12,
  },

  iconSocial: {
    width: 22,
    height: 22,
    marginRight: 10,
  },

  buttonSocialText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
});