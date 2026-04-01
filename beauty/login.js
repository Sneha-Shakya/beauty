import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Glam Beauty</Text>
      <Text style={styles.subtitle}>Your beauty journey starts here ✨</Text>

      <TextInput placeholder="Username" style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.link}>New to GlamBeauty? Sign Up</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF1F5',
    justifyContent: 'center',
    padding: 20
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#C77D95',
    textAlign: 'center'
  },
  subtitle: {
    textAlign: 'center',
    marginVertical: 15,
    color: '#555'
  },
  input: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12
  },
  button: {
    backgroundColor: '#C77D95',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center'
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold'
  },
  link: {
    marginTop: 15,
    textAlign: 'center',
    color: '#C77D95'
  }
});