import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  SafeAreaView,
  TextInput,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Paletas de cores para cada tema
const TEMAS = {
  escuro: {
    fundo: '#9AA8BE',
    fundoTela: '#9AA8BE',
    cardPrincipal: '#1E2F6D',
    cardSecundario: '#2E3F80',
    idBox: '#3147A5',
    destaque: '#7C8CFF',
    textoPrincipal: '#fff',
    textoSecundario: '#AFC3FF',
    perigo: '#ff0000ff',
    sucesso: '#4CAF50',
  },
  claro: {
    fundo: '#F2F4F8',
    fundoTela: '#F2F4F8',
    cardPrincipal: '#FFFFFF',
    cardSecundario: '#FFFFFF',
    idBox: '#E4E9FF',
    destaque: '#5B6FE3',
    textoPrincipal: '#1B2240',
    textoSecundario: '#5B6378',
    perigo: '#D32F2F',
    sucesso: '#2E7D32',
  },
};

// Idiomas disponíveis e seus textos traduzidos
const TRADUCOES = {
  pt: {
    configuracoes: 'Configurações',
    editarNome: 'Editar Nome ',
    editarEmail: 'Editar Email',
    alterarFoto: 'Alterar foto',
    conta: 'Conta',
    aparencia: 'Aparência',
    idioma: 'Idioma',
    faq: 'Dúvidas frequentes(FAQ)',
    sobreNos: 'Sobre nós',
    protese: 'Protese',
    idUsuario: 'ID do usuário: #L345678',
    contaTitulo: 'Conta',
    editarNomeItem: 'Editar nome',
    editarEmailItem: 'Editar email',
    alterarFotoPerfil: 'Alterar foto de Perfil',
    alterarSenha: 'Alterar senha',
    editarPerfil: 'Editar Perfil',
    excluirPerfil: 'Excluir Perfil',
    tema: 'Tema',
    claroOpcao: 'Claro',
    escuroOpcao: 'Escuro',
    sistemaOpcao: 'Sistema',
    portugues: 'Português (Brasil)',
    ingles: 'English (US)',
    espanhol: 'Español',
    faqTitulo: 'Dúvidas Frequentes',
    faqPergunta1: 'Como faço para cadastrar uma prótese?',
    faqResposta1: 'Acesse o menu "Prótese" e clique em "Adicionar nova prótese".',
    faqPergunta2: 'Como alterar minha senha?',
    faqResposta2: 'Vá em "Conta" e selecione "Alterar senha".',
    faqPergunta3: 'O app é gratuito?',
    faqResposta3: 'Sim, o aplicativo é totalmente gratuito.',
    sobreTitulo: 'Sobre Nós',
    sobreApp: 'App de Próteses',
    sobreVersao: 'Versão 1.0.0',
    sobreDesc: 'Desenvolvido para facilitar o gerenciamento de próteses.',
    sobreDireitos: '© 2024 Todos os direitos reservados.',
    visitarSite: 'Visitar nosso site',
    proteseTitulo: 'Prótese',
    protese1: 'Prótese 1 - Braço',
    protese2: 'Prótese 2 - Perna',
    statusAtivo: 'Status: Ativo',
    statusInativo: 'Status: Inativo',
    adicionarProtese: 'Adicionar Prótese',
  },
  en: {
    configuracoes: 'Settings',
    editarNome: 'Edit Name ',
    editarEmail: 'Edit Email',
    alterarFoto: 'Change photo',
    conta: 'Account',
    aparencia: 'Appearance',
    idioma: 'Language',
    faq: 'FAQ',
    sobreNos: 'About us',
    protese: 'Prosthesis',
    idUsuario: 'User ID: #L345678',
    contaTitulo: 'Account',
    editarNomeItem: 'Edit name',
    editarEmailItem: 'Edit email',
    alterarFotoPerfil: 'Change profile photo',
    alterarSenha: 'Change password',
    editarPerfil: 'Edit Profile',
    excluirPerfil: 'Delete Profile',
    tema: 'Theme',
    claroOpcao: 'Light',
    escuroOpcao: 'Dark',
    sistemaOpcao: 'System',
    portugues: 'Português (Brasil)',
    ingles: 'English (US)',
    espanhol: 'Español',
    faqTitulo: 'Frequently Asked Questions',
    faqPergunta1: 'How do I register a prosthesis?',
    faqResposta1: 'Go to the "Prosthesis" menu and tap "Add new prosthesis".',
    faqPergunta2: 'How do I change my password?',
    faqResposta2: 'Go to "Account" and select "Change password".',
    faqPergunta3: 'Is the app free?',
    faqResposta3: 'Yes, the app is completely free.',
    sobreTitulo: 'About Us',
    sobreApp: 'Prosthesis App',
    sobreVersao: 'Version 1.0.0',
    sobreDesc: 'Built to make prosthesis management easier.',
    sobreDireitos: '© 2024 All rights reserved.',
    visitarSite: 'Visit our website',
    proteseTitulo: 'Prosthesis',
    protese1: 'Prosthesis 1 - Arm',
    protese2: 'Prosthesis 2 - Leg',
    statusAtivo: 'Status: Active',
    statusInativo: 'Status: Inactive',
    adicionarProtese: 'Add Prosthesis',
  },
  es: {
    configuracoes: 'Configuración',
    editarNome: 'Editar Nombre ',
    editarEmail: 'Editar Correo',
    alterarFoto: 'Cambiar foto',
    conta: 'Cuenta',
    aparencia: 'Apariencia',
    idioma: 'Idioma',
    faq: 'Preguntas frecuentes (FAQ)',
    sobreNos: 'Sobre nosotros',
    protese: 'Prótesis',
    idUsuario: 'ID de usuario: #L345678',
    contaTitulo: 'Cuenta',
    editarNomeItem: 'Editar nombre',
    editarEmailItem: 'Editar correo',
    alterarFotoPerfil: 'Cambiar foto de perfil',
    alterarSenha: 'Cambiar contraseña',
    editarPerfil: 'Editar Perfil',
    excluirPerfil: 'Eliminar Perfil',
    tema: 'Tema',
    claroOpcao: 'Claro',
    escuroOpcao: 'Oscuro',
    sistemaOpcao: 'Sistema',
    portugues: 'Português (Brasil)',
    ingles: 'English (US)',
    espanhol: 'Español',
    faqTitulo: 'Preguntas Frecuentes',
    faqPergunta1: '¿Cómo registro una prótesis?',
    faqResposta1: 'Ve al menú "Prótesis" y toca "Agregar nueva prótesis".',
    faqPergunta2: '¿Cómo cambio mi contraseña?',
    faqResposta2: 'Ve a "Cuenta" y selecciona "Cambiar contraseña".',
    faqPergunta3: '¿La aplicación es gratuita?',
    faqResposta3: 'Sí, la aplicación es completamente gratuita.',
    sobreTitulo: 'Sobre Nosotros',
    sobreApp: 'App de Prótesis',
    sobreVersao: 'Versión 1.0.0',
    sobreDesc: 'Desarrollado para facilitar la gestión de prótesis.',
    sobreDireitos: '© 2024 Todos los derechos reservados.',
    visitarSite: 'Visitar nuestro sitio web',
    proteseTitulo: 'Prótesis',
    protese1: 'Prótesis 1 - Brazo',
    protese2: 'Prótesis 2 - Pierna',
    statusAtivo: 'Estado: Activo',
    statusInativo: 'Estado: Inactivo',
    adicionarProtese: 'Agregar Prótesis',
  },
};

export default function Configuracoes({ navigation }) {
  const [telaAtual, setTelaAtual] = useState('configuracoes');
  const [temaSelecionado, setTemaSelecionado] = useState('escuro');
  const [idiomaSelecionado, setIdiomaSelecionado] = useState('pt');

  const temaAtivo = temaSelecionado === 'claro' ? 'claro' : 'escuro';
  const cores = TEMAS[temaAtivo];
  const styles = criarStyles(cores);
  const t = TRADUCOES[idiomaSelecionado];

  const navegarPara = (tela) => {
    setTelaAtual(tela);
  };

  const voltar = () => {
    setTelaAtual('configuracoes');
  };

  const abrirSite = async () => {
    const url = 'https://projetodotccteste.vercel.app/duvidas.html';
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Erro', 'Não foi possível abrir o link');
      }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao tentar abrir o site');
    }
  };

  // Tela de Configurações Principal
  const TelaConfiguracoes = () => {
    const opcoes = [
      {
        id: 1,
        nome: t.conta,
        icon: 'person',
        acao: () => navegarPara('conta'),
      },
      {
        id: 2,
        nome: t.aparencia,
        icon: 'palette',
        acao: () => navegarPara('aparencia'),
      },
      {
        id: 3,
        nome: t.idioma,
        icon: 'language',
        acao: () => navegarPara('idioma'),
      },
      {
        id: 4,
        nome: t.faq,
        icon: 'help',
        acao: () => navegarPara('faq'),
      },
      {
        id: 5,
        nome: t.sobreNos,
        icon: 'info',
        acao: () => navegarPara('sobre'),
      },
      {
        id: 6,
        nome: t.protese,
        icon: 'settings',
        acao: () => navegarPara('protese'),
      },
    ];

    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>{t.configuracoes}</Text>

        <View style={styles.profileCard}>
          <Image
            source={require('../../../assets/icone.png')}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.name}>Luiz Augusto</Text>
            <Text style={styles.email}>louisguto@gmail.com</Text>
            <View style={styles.idBox}>
              <Text style={styles.idText}>{t.idUsuario}</Text>
            </View>
          </View>
        </View>

        {opcoes.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.button}
            onPress={item.acao}
          >
            <Icon name={item.icon} size={22} color={cores.destaque} />
            <Text style={styles.buttonText}>{item.nome}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  // Tela de Conta
  const TelaConta = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={cores.textoPrincipal} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t.contaTitulo}</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView style={styles.telaContent}>
        {/* Card do perfil */}
        <View style={styles.profileCard}>
          <Image
            source={require('../../../assets/icone.png')}
            style={styles.avatarGrande}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>Luiz Augusto</Text>
            <Text style={styles.email}>louisguto@gmail.com</Text>
            <View style={styles.idBox}>
              <Text style={styles.idText}>{t.idUsuario}</Text>
            </View>
          </View>
        </View>

        {/* Opções da conta */}
        <TouchableOpacity style={styles.infoItem} onPress={() => Alert.alert('Editar Nome', 'Função em desenvolvimento')}>
          <Icon name="person-outline" size={24} color={cores.destaque} />
          <Text style={styles.infoText}>{t.editarNomeItem}</Text>
          <Icon name="chevron-right" size={24} color={cores.textoSecundario} style={styles.chevronIcon} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.infoItem} onPress={() => Alert.alert('Editar Email', 'Função em desenvolvimento')}>
          <Icon name="email-outline" size={24} color={cores.destaque} />
          <Text style={styles.infoText}>{t.editarEmailItem}</Text>
          <Icon name="chevron-right" size={24} color={cores.textoSecundario} style={styles.chevronIcon} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.infoItem} onPress={() => Alert.alert('Alterar Foto', 'Função em desenvolvimento')}>
          <Icon name="photo-camera" size={24} color={cores.destaque} />
          <Text style={styles.infoText}>{t.alterarFotoPerfil}</Text>
          <Icon name="chevron-right" size={24} color={cores.textoSecundario} style={styles.chevronIcon} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.infoItem} onPress={() => Alert.alert('Alterar Senha', 'Função em desenvolvimento')}>
          <Icon name="lock-outline" size={24} color={cores.destaque} />
          <Text style={styles.infoText}>{t.alterarSenha}</Text>
          <Icon name="chevron-right" size={24} color={cores.textoSecundario} style={styles.chevronIcon} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonEditar}>
          <Text style={styles.buttonEditarText}>{t.editarPerfil}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonExcluir}>
          <Text style={styles.buttonEditarText}>{t.excluirPerfil}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );

  // Tela de Aparência
  const TelaAparencia = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={cores.textoPrincipal} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t.aparencia}</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.telaContent}>
        <Text style={styles.telaSubtitulo}>{t.tema}</Text>

        <TouchableOpacity
          style={styles.opcaoItem}
          onPress={() => setTemaSelecionado('claro')}
        >
          <Icon name="brightness-4" size={24} color={cores.destaque} />
          <Text style={styles.opcaoText}>{t.claroOpcao}</Text>
          {temaSelecionado === 'claro' && (
            <Icon
              name="check-circle"
              size={24}
              color={cores.sucesso}
              style={styles.checkIcon}
            />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.opcaoItem}
          onPress={() => setTemaSelecionado('escuro')}
        >
          <Icon name="brightness-2" size={24} color={cores.destaque} />
          <Text style={styles.opcaoText}>{t.escuroOpcao}</Text>
          {temaSelecionado === 'escuro' && (
            <Icon
              name="check-circle"
              size={24}
              color={cores.sucesso}
              style={styles.checkIcon}
            />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.opcaoItem}
          onPress={() => setTemaSelecionado('sistema')}
        >
          <Icon name="brightness-auto" size={24} color={cores.destaque} />
          <Text style={styles.opcaoText}>{t.sistemaOpcao}</Text>
          {temaSelecionado === 'sistema' && (
            <Icon
              name="check-circle"
              size={24}
              color={cores.sucesso}
              style={styles.checkIcon}
            />
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  // Tela de Idioma
  const TelaIdioma = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={cores.textoPrincipal} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t.idioma}</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.telaContent}>
        <TouchableOpacity
          style={styles.opcaoItem}
          onPress={() => setIdiomaSelecionado('pt')}
        >
          <Text style={styles.opcaoText}>{t.portugues}</Text>
          {idiomaSelecionado === 'pt' && (
            <Icon
              name="check-circle"
              size={24}
              color={cores.sucesso}
              style={styles.checkIcon}
            />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.opcaoItem}
          onPress={() => setIdiomaSelecionado('en')}
        >
          <Text style={styles.opcaoText}>{t.ingles}</Text>
          {idiomaSelecionado === 'en' && (
            <Icon
              name="check-circle"
              size={24}
              color={cores.sucesso}
              style={styles.checkIcon}
            />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.opcaoItem}
          onPress={() => setIdiomaSelecionado('es')}
        >
          <Text style={styles.opcaoText}>{t.espanhol}</Text>
          {idiomaSelecionado === 'es' && (
            <Icon
              name="check-circle"
              size={24}
              color={cores.sucesso}
              style={styles.checkIcon}
            />
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  // Tela de FAQ
  const TelaFAQ = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={cores.textoPrincipal} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t.faqTitulo}</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView style={styles.telaContent}>
        <View style={styles.faqItem}>
          <Text style={styles.faqPergunta}>{t.faqPergunta1}</Text>
          <Text style={styles.faqResposta}>{t.faqResposta1}</Text>
        </View>
        <View style={styles.faqItem}>
          <Text style={styles.faqPergunta}>{t.faqPergunta2}</Text>
          <Text style={styles.faqResposta}>{t.faqResposta2}</Text>
        </View>
        <View style={styles.faqItem}>
          <Text style={styles.faqPergunta}>{t.faqPergunta3}</Text>
          <Text style={styles.faqResposta}>{t.faqResposta3}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );

  // Tela de Sobre Nós (COM LINK)
  const TelaSobre = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={cores.textoPrincipal} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t.sobreTitulo}</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.telaContent}>
        <View style={styles.sobreContainer}>
          <Icon name="info" size={60} color={cores.destaque} />
          <Text style={styles.sobreTitulo}>{t.sobreApp}</Text>
          <Text style={styles.sobreTexto}>
            {t.sobreVersao}
          </Text>
          <Text style={styles.sobreTexto}>
            {t.sobreDesc}
          </Text>
          <Text style={styles.sobreTexto}>
            {t.sobreDireitos}
          </Text>
          
          {/* Botão para visitar o site */}
          <TouchableOpacity 
            style={styles.buttonSite}
            onPress={abrirSite}
          >
            <Icon name="open-in-browser" size={24} color="#fff" />
            <Text style={styles.buttonSiteText}>{t.visitarSite}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );

  // Tela de Prótese
  const TelaProtese = () => (
    <SafeAreaView style={styles.telaContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={voltar} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={cores.textoPrincipal} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t.proteseTitulo}</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.telaContent}>
        <TouchableOpacity style={styles.proteseCard}>
          <Icon name="settings" size={30} color={cores.destaque} />
          <Text style={styles.proteseNome}>{t.protese1}</Text>
          <Text style={styles.proteseStatus}>{t.statusAtivo}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.proteseCard}>
          <Icon name="settings" size={30} color={cores.destaque} />
          <Text style={styles.proteseNome}>{t.protese2}</Text>
          <Text style={styles.proteseStatus}>{t.statusInativo}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonAdicionar}>
          <Icon name="add" size={24} color="#fff" />
          <Text style={styles.buttonAdicionarText}>{t.adicionarProtese}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  const renderizarTela = () => {
    switch (telaAtual) {
      case 'configuracoes':
        return <TelaConfiguracoes />;
      case 'conta':
        return <TelaConta />;
      case 'aparencia':
        return <TelaAparencia />;
      case 'idioma':
        return <TelaIdioma />;
      case 'faq':
        return <TelaFAQ />;
      case 'sobre':
        return <TelaSobre />;
      case 'protese':
        return <TelaProtese />;
      default:
        return <TelaConfiguracoes />;
    }
  };

  return renderizarTela();
}

const criarStyles = (cores) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: cores.fundo,
      padding: 15,
    },
    title: {
      color: cores.textoPrincipal,
      fontSize: 18,
      marginBottom: 10,
    },
    profileCard: {
      backgroundColor: cores.cardPrincipal,
      borderRadius: 15,
      padding: 15,
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 15,
    },
    profileInfo: {
      flex: 1,
      marginLeft: 10,
    },
    avatar: {
      width: 60,
      height: 60,
      borderRadius: 30,
      marginRight: 10,
    },
    avatarGrande: {
      width: 70,
      height: 70,
      borderRadius: 35,
    },
    name: {
      color: cores.textoPrincipal,
      fontWeight: 'bold',
      fontSize: 16,
    },
    email: {
      color: cores.textoSecundario,
      fontSize: 12,
    },
    foto: {
      color: cores.textoPrincipal,
      fontWeight: 'bold',
      fontSize: 16,
    },
    idBox: {
      backgroundColor: cores.idBox,
      padding: 5,
      borderRadius: 8,
      marginTop: 5,
    },
    idText: {
      color: cores.textoPrincipal,
      fontSize: 11,
    },
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: cores.cardSecundario,
      padding: 15,
      borderRadius: 12,
      marginBottom: 10,
    },
    buttonText: {
      color: cores.textoPrincipal,
      fontSize: 15,
      marginLeft: 10,
    },

    // Estilos das telas secundárias
    telaContainer: {
      flex: 1,
      backgroundColor: cores.fundoTela,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 15,
      backgroundColor: cores.cardPrincipal,
    },
    backButton: {
      padding: 5,
    },
    headerTitle: {
      color: cores.textoPrincipal,
      fontSize: 18,
      fontWeight: 'bold',
    },
    telaContent: {
      flex: 1,
      padding: 15,
    },
    infoItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: cores.cardSecundario,
      padding: 15,
      borderRadius: 12,
      marginBottom: 10,
    },
    infoText: {
      color: cores.textoPrincipal,
      fontSize: 15,
      marginLeft: 10,
      flex: 1,
    },
    chevronIcon: {
      marginLeft: 'auto',
    },
    buttonEditar: {
      backgroundColor: cores.destaque,
      padding: 15,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 10,
    },
    buttonExcluir: {
      backgroundColor: cores.perigo,
      padding: 15,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 10,
    },
    buttonEditarText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
    },
    telaSubtitulo: {
      color: cores.textoPrincipal,
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 15,
    },
    opcaoItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: cores.cardSecundario,
      padding: 15,
      borderRadius: 12,
      marginBottom: 10,
    },
    opcaoText: {
      color: cores.textoPrincipal,
      fontSize: 15,
      marginLeft: 10,
      flex: 1,
    },
    checkIcon: {
      marginLeft: 'auto',
    },
    faqItem: {
      backgroundColor: cores.cardSecundario,
      padding: 15,
      borderRadius: 12,
      marginBottom: 10,
    },
    faqPergunta: {
      color: cores.textoPrincipal,
      fontSize: 15,
      fontWeight: 'bold',
      marginBottom: 5,
    },
    faqResposta: {
      color: cores.textoSecundario,
      fontSize: 14,
    },
    sobreContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      paddingVertical: 20,
    },
    sobreTitulo: {
      color: cores.textoPrincipal,
      fontSize: 22,
      fontWeight: 'bold',
      marginTop: 15,
    },
    sobreTexto: {
      color: cores.textoSecundario,
      fontSize: 14,
      textAlign: 'center',
      marginTop: 5,
    },
    buttonSite: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: cores.destaque,
      padding: 15,
      borderRadius: 12,
      marginTop: 30,
      width: '80%',
      alignSelf: 'center',
    },
    buttonSiteText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
      marginLeft: 10,
    },
    proteseCard: {
      backgroundColor: cores.cardSecundario,
      padding: 15,
      borderRadius: 12,
      marginBottom: 10,
      flexDirection: 'row',
      alignItems: 'center',
    },
    proteseNome: {
      color: cores.textoPrincipal,
      fontSize: 15,
      marginLeft: 10,
      flex: 1,
    },
    proteseStatus: {
      color: cores.textoSecundario,
      fontSize: 12,
    },
    buttonAdicionar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: cores.destaque,
      padding: 15,
      borderRadius: 12,
      marginTop: 10,
    },
    buttonAdicionarText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
      marginLeft: 10,
    },
  });