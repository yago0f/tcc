import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Perfil() {
  return (
    <ScrollView style={styles.container}>

      {/* Título */}
      <Text style={styles.title}>Perfil</Text>

      {/* Card Perfil */}
      <View style={styles.profileCard}>
        <Image
          source={require('../../../assets/icone.png')}
          style={styles.avatar}
        />

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>Luiz Augusto</Text>
          <Text style={styles.email}>louisguto@gmail.com</Text>

          <View style={styles.idBox}>
            <Text style={styles.idText}>ID do usuário: #L345678</Text>
          </View>
        </View>
      </View>

      {/* Card Prótese */}
      <View style={styles.prosthesisCard}>
        <Text style={styles.smallTitle}>Prótese #01</Text>

        <View style={styles.prosthesisContent}>
          <Image
            source={require('../../../assets/protese_PRO.png')}
            style={styles.hand}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.prosthesisName}>Mão 3D Pro</Text>
            <Text style={styles.model}>*Modelo: MD4 - 2026</Text>

            <Text style={styles.battery}>🔋 25%</Text>
            <Text style={styles.load}>Coloque para carregar!</Text>
          </View>
        </View>

        <Text style={styles.connected}>• Conectada</Text>
      </View>

      {/* Cards inferiores */}
      <View style={styles.row}>

        {/* Uso */}
        <View style={styles.smallCard}>
          <Text style={styles.cardTitle}>Uso da Prótese</Text>

          <Text style={styles.info}>Uso diário</Text>
          <Text style={styles.value}>5:37 min</Text>

          <Text style={styles.info}>Último uso</Text>
          <Text style={styles.value}>Hoje, 15:45</Text>

          <Text style={styles.info}>Conexões realizadas</Text>
          <Text style={styles.value}>26</Text>
        </View>

        {/* Info pessoal */}
        <View style={styles.smallCard}>
          <Text style={styles.cardTitle}>Informações Pessoais</Text>

          <Text style={styles.info}>Nome Completo</Text>
          <Text style={styles.value}>Luiz Augusto de Souza</Text>

          <Text style={styles.info}>Data de Nascimento</Text>
          <Text style={styles.value}>29/05/2007</Text>

          <Text style={styles.info}>Telefone</Text>
          <Text style={styles.value}>(13)99878-5678</Text>

          <Text style={styles.info}>E-mail</Text>
          <Text style={styles.value}>louisguto@gmail.com</Text>
        </View>
      </View>

      {/* Atalhos */}
      <View style={styles.shortcuts}>
        <Text style={styles.shortcutTitle}>Atalhos Rápidos</Text>

        <View style={styles.shortcutButtons}>
          <TouchableOpacity style={styles.btn}>
            <Icon name="settings" size={20} color="#fff" />
            <Text style={styles.btnText}>Configurações</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutBtn}>
            <Icon name="logout" size={20} color="red" />
            <Text style={styles.logoutText}>Sair da Conta</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Ajuda */}
      <Text style={styles.help}>Ajuda</Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A8B3C7',
    padding: 15,
  },

  title: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 10,
  },

  profileCard: {
    backgroundColor: '#1E2F6D',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 10,
  },

  name: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  email: {
    color: '#AFC3FF',
    fontSize: 12,
  },

  idBox: {
    backgroundColor: '#3147A5',
    padding: 5,
    borderRadius: 8,
    marginTop: 5,
    alignSelf: 'flex-start',
  },

  idText: {
    color: '#fff',
    fontSize: 11,
  },

  prosthesisCard: {
    backgroundColor: '#6C87C8',
    borderRadius: 15,
    padding: 15,
    marginTop: 15,
  },

  smallTitle: {
    color: '#fff',
    fontSize: 12,
  },

  prosthesisContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  hand: {
    width: 70,
    height: 70,
    marginRight: 10,
  },

  prosthesisName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  model: {
    color: '#DDE6FF',
    fontSize: 12,
  },

  battery: {
    color: '#000',
    marginTop: 5,
  },

  load: {
    color: 'red',
    fontSize: 12,
  },

  connected: {
    color: '#000000ff',
    fontSize: 12,
    textAlign: 'right',
  },

  row: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 10,
  },

  smallCard: {
    flex: 1,
    backgroundColor: '#6C87C8',
    borderRadius: 15,
    padding: 10,
  },

  cardTitle: {
    color: '#fff',
    marginBottom: 5,
  },

  info: {
    color: '#DDE6FF',
    fontSize: 11,
  },

  value: {
    color: '#fff',
    fontSize: 12,
    marginBottom: 5,
  },

  shortcuts: {
    backgroundColor: '#2B3F8F',
    borderRadius: 15,
    padding: 15,
    marginTop: 15,
  },

  shortcutTitle: {
    color: '#fff',
    marginBottom: 10,
  },

  shortcutButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  btnText: {
    color: '#fff',
  },

  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  logoutText: {
    color: 'red',
  },

  help: {
    textAlign: 'center',
    marginTop: 20,
    textDecorationLine: 'underline',
  },
});