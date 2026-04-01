import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, KeyboardAvoidingView, Platform, StatusBar, Image
} from 'react-native';
import { router } from 'expo-router';

export default function LoginScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleLogin = () => {
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

        {/* Logo */}
        <Text style={styles.logoText}>Glam Beauty ✨</Text>

        <Text style={styles.hello}>Hello Glam!</Text>
        <Text style={styles.tagline}>Your beauty journey starts here...</Text>

        {/* Form */}
        <View style={styles.form}>
          {!isLogin && (
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>👤</Text>
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                placeholderTextColor="#aaa"
                value={name}
                onChangeText={setName}
              />
            </View>
          )}

          <View style={styles.inputWrapper}>
            <Text style={styles.inputIcon}>✉️</Text>
            <TextInput
              style={styles.input}
              placeholder="Username / Email"
              placeholderTextColor="#aaa"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.inputIcon}>🔒</Text>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Password"
              placeholderTextColor="#aaa"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Text style={styles.inputIcon}>{showPassword ? '🙈' : '👁️'}</Text>
            </TouchableOpacity>
          </View>

          {isLogin && (
            <TouchableOpacity style={styles.forgotBtn}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginBtnText}>{isLogin ? 'Login' : 'Sign Up'}</Text>
          </TouchableOpacity>

          {isLogin && (
            <>
              <Text style={styles.orText}>— Or continue with —</Text>
              <View style={styles.socialRow}>

                {/* Facebook */}
                <TouchableOpacity style={styles.socialBtn}>
                  <Image
                    source={{ uri: 'data:image/png;base64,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' }}                   
                     style={styles.socialImage}
                  />
                </TouchableOpacity>

                {/* Google */}
                <TouchableOpacity style={styles.socialBtn}>
                  <Image
                    source={{ uri: 'https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png' }}
                    style={styles.socialImage}
                  />
                </TouchableOpacity>

                {/* Apple */}
                <TouchableOpacity style={styles.socialBtn}>
                  <Image
                    source={{ uri: 'https://www.apple.com/ac/structured-data/images/knowledge_graph_logo.png' }}
                    style={styles.socialImage}
                  />
                </TouchableOpacity>

              </View>

              <TouchableOpacity onPress={() => setIsLogin(false)}>
                <Text style={styles.switchText}>
                  New to GlamBeauty? <Text style={styles.switchLink}>Sign Up</Text>
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.skipBtn} onPress={handleLogin}>
                <Text style={styles.skipText}>Skip for now</Text>
              </TouchableOpacity>
            </>
          )}

          {!isLogin && (
            <TouchableOpacity onPress={() => setIsLogin(true)}>
              <Text style={styles.switchText}>
                Already have an account? <Text style={styles.switchLink}>Login</Text>
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F4E1FF',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 30,
  },
  logoText: {
    fontSize: 45,
    fontWeight: '800',
    color: '#7A2F6F',
    letterSpacing: 0.5,
    marginBottom: 50,
    textAlign: 'center',
  },
  hello: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2d2d2d',
    marginBottom: 6,
  },
  tagline: {
    fontSize: 15,
    color: '#999',
    fontStyle: 'italic',
    marginBottom: 28,
  },
  form: {
    width: '100%',
    alignItems: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#f0d8de',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
    width: '100%',
  },
  inputIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 16,
  },
  forgotText: {
    color: '#A96793',
    fontSize: 13,
  },
  loginBtn: {
    backgroundColor: '#B06C9B',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 60,
    shadowColor: '#B06C9B',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 20,
    alignSelf: 'center',
  },
  loginBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  orText: {
    textAlign: 'center',
    color: '#555',
    marginVertical: 16,
    fontSize: 13,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 24,
  },
  socialBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  socialImage: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  switchText: {
    textAlign: 'center',
    color: '#555',
    fontSize: 13,
    marginBottom: 12,
  },
  switchLink: {
    color: '#A96793',
    fontWeight: '700',
  },
  skipBtn: {
    marginTop: 8,
    alignSelf: 'center',
  },
  skipText: {
    color: '#aaa',
    fontSize: 13,
    textDecorationLine: 'underline',
  },
});
