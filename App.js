import React,{useState} from 'react';
import{SafeAreaView, View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert} from 'react-native';

export default function App() {
  const [pagina, setPagina] = useState('home');
  return(
    <SafeAreaView style={styles.container}>
       <Header pagina={pagina} setPagina={setPagina}/>
       <ScrollView contentContainerStyle={styles.content}>
         {pagina === 'home' && <Home />}
         {pagina === 'sobre' && <Sobre />}
         {pagina === 'servicos' && <Servicos />}
         {pagina === 'contato' && <Contato />}
        
       </ScrollView>
       <Footer />
    </SafeAreaView>
  );
}

function Header({pagina, setPagina}) {
 return( 
<View style={styles.header}>
  <Text style={styles.headerTitle}>Ecosus</Text>
  <View style={styles.nav}>
 {['home', 'sobre', 'servicos', 'contato'].map((p)=> (
  <TouchableOpacity
  key={p}
  style={[styles.navbutton, pagina === p && styles.navbuttonActive]}
  onPress={()=>setPagina(p)}
  >
    <Text style={[styles.navbuttonText]}>{p.charAt(0).toUpperCase() + p.slice(1)}</Text>
  </TouchableOpacity>
))}
  </View>
</View>
   ); 
}

function Home() {
  return(
    <View style={styles.section}>
      <Text style={styles.Title}>Bem-vindo!</Text>
      <Text>Somos a Ecosus, sua parceira na jornada de sustentabilidade.</Text>
    </View>
  );
}

function Sobre() {
  return(
    <View style={styles.section}>
      <Text style={styles.Title}>Sobre</Text>
      <Text>"Conectando você à natureza, respeitando nossas raízes."</Text>
      <Text>Fazemos viajens sustentáveis, respeitando o meio ambiente e a cultura local.</Text>
    </View>
  );
}

function Servicos() {
  return(
    <View style={styles.section}>
      <Text style={styles.title}>Servicos da companhia</Text>
      <Text>- Viagens sustentáveis locais;</Text>
      <Text>- Viajens sustentáveis internacionais;</Text>
      <Text>- Guias locais;</Text>
      <Text>- Guias internacionais;</Text>
    </View>
  );
}

function Contato() {
    const [nome, setNome] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [mensagem, setMensagem] = React.useState('');

    function enviar() {
      if (!nome || !email || !mensagem) {
        Alert.alert('Erro', 'Por favor preencher todos os campos');
        return;
      }
      Alert.alert('Mensagem enviada',`Obrigado, ${nome}! Retornaremos em breve.`);
      setNome('');
      setEmail('');
      setMensagem('');
    }
    return(
      <View style={styles.section}>
        <Text style={styles.title}>Contato</Text>
        <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        />
        <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        />
        <TextInput
        style={styles.input}
        placeholder="Mensagem"
        value={mensagem}
        onChangeText={setMensagem}
        />
        <TouchableOpacity style={styles.button} onPress={enviar}>
          <Text style={styles.buttonText}>Enviar</Text>
        </TouchableOpacity>
      </View>
    );
}

function Footer() {
  return(
    <View style={styles.footer}>
      <Text style={{color: '#00e5e5'}}>Ecosus: sustentabilidade para você!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#9fffff'},
  header:{
    backgroundColor: '#71ffff',
    padding: 40,
  },
  headerTitle:{
    color: '#00e5e5',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  nav:{
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  navbutton:{
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 7,
  },
  navbuttonActive:{
    backgroundColor: '#88CDF6',
  },
  navbuttonText:{
    color: '#BCE5FF',
    fontWeight: 'bold',
  },
  content:{
    padding: 20,
    flexGrow: 1,
  },
  section:{
    marginBottom: 20,
  },
  title:{
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input:{
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 7,
    marginBottom: 15,
  },
  button:{
    backgroundColor: '#88CDF6',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText:{
    color: '#BCE5FF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer:{
    backgroundColor: '#71ffff',
    padding: 15,
    alignItems: 'center',
  },
});
